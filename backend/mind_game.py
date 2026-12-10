import json
import random
import time
from typing import Annotated, Literal
from unicodedata import normalize
from uuid import UUID, uuid4

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import text

from mind_game_words import WORD_BANKS

Language = Literal['en', 'fr']
MAX_LEVEL = 10
INITIAL_LIVES = 4
WORD_COUNT = sum(range(1, MAX_LEVEL + 1))


def initialize_mind_game(connection):
    connection.execute(text("""
        CREATE TABLE IF NOT EXISTS mind_game_runs (
            id uuid PRIMARY KEY,
            email text NOT NULL REFERENCES accounts(email) ON DELETE CASCADE,
            language text NOT NULL,
            category text NOT NULL,
            state jsonb NOT NULL,
            score integer NOT NULL DEFAULT 0,
            finished boolean NOT NULL DEFAULT false,
            created_at timestamptz NOT NULL DEFAULT now()
        )
    """))
    connection.execute(text("""
        CREATE INDEX IF NOT EXISTS mind_game_leaderboard_idx
        ON mind_game_runs (language, email, category) WHERE finished
    """))
    connection.execute(text("""
        CREATE INDEX IF NOT EXISTS mind_game_in_progress_idx
        ON mind_game_runs (email, created_at) WHERE NOT finished
    """))


class StartGame(BaseModel):
    language: Language
    category: str = Field(max_length=30)


class GameReference(BaseModel):
    game_id: UUID


class Attempt(GameReference):
    attempt: int = Field(ge=1, le=MAX_LEVEL + INITIAL_LIVES - 1)


class Answers(Attempt):
    words: list[Annotated[str, Field(max_length=80)]] = Field(max_length=MAX_LEVEL + 1)


def deadline(level):
    return time.time_ns() // 1_000_000 + (10 + 2 * (level - 1)) * 1000


def answer_deadline(state):
    return state['deadline'] + (30 + 10 * (state['level'] - 1)) * 1000


def level_words(state):
    level = state['level']
    start = level * (level - 1) // 2
    return state['deck'][start:start + level]


def visible_round(game_id, state, score):
    now = time.time_ns() // 1_000_000
    remaining = max(0, state['deadline'] - now)
    return {
        'gameId': game_id,
        'attempt': state['attempt'],
        'level': state['level'],
        'lives': state['lives'],
        'score': score,
        'remainingMs': remaining,
        'answerRemainingMs': max(0, answer_deadline(state) - now),
        'words': level_words(state) if remaining else [],
    }


def spelling(word):
    return normalize('NFC', word.strip()).lower()


def locked_run(connection, email, game_id):
    run = connection.execute(text("""
        SELECT id, state, score, finished FROM mind_game_runs
        WHERE id = :id AND email = :email FOR UPDATE
    """), {'id': game_id, 'email': email}).mappings().first()
    if run is None:
        raise HTTPException(404, 'Game not found.')
    return run


def save_run(connection, game_id, state, score, finished):
    connection.execute(text("""
        UPDATE mind_game_runs SET state = CAST(:state AS jsonb), score = :score, finished = :finished
        WHERE id = :id
    """), {'id': game_id, 'state': json.dumps(state), 'score': score, 'finished': finished})


def mind_game_router(engine, current):
    router = APIRouter(prefix='/mind-game')

    def student(account=Depends(current)):
        if account['role'] != 'student':
            raise HTTPException(403, 'Student access required.')
        return account

    @router.post('/start')
    def start(body: StartGame, account=Depends(student)):
        bank = WORD_BANKS[body.language].get(body.category)
        if bank is None:
            raise HTTPException(404, 'Category not found.')

        game_id = uuid4()
        state = {
            'deck': random.sample(bank, WORD_COUNT),
            'level': 1,
            'attempt': 1,
            'lives': INITIAL_LIVES,
            'deadline': deadline(1),
            'result': None,
        }
        with engine.begin() as connection:
            connection.execute(text("""
                DELETE FROM mind_game_runs WHERE email = :email AND NOT finished
                AND created_at < now() - interval '1 day'
            """), {'email': account['email']})
            connection.execute(text("""
                INSERT INTO mind_game_runs(id, email, language, category, state)
                VALUES (:id, :email, :language, :category, CAST(:state AS jsonb))
            """), {
                'id': game_id, 'email': account['email'], 'language': body.language,
                'category': body.category, 'state': json.dumps(state),
            })
        return visible_round(game_id, state, 0)

    @router.post('/answer')
    def answer(body: Answers, account=Depends(student)):
        with engine.begin() as connection:
            run = locked_run(connection, account['email'], body.game_id)
            state = run['state']
            if body.attempt != state['attempt']:
                raise HTTPException(409, 'This round has ended.')
            if state['result'] is not None:
                return state['result']
            now = time.time_ns() // 1_000_000
            if now < state['deadline']:
                raise HTTPException(409, 'The memorization timer is still running.')

            expected = level_words(state)
            submitted = [spelling(word) for word in body.words if word.strip()]
            timed_out = now >= answer_deadline(state)
            passed = not timed_out and sorted(submitted) == sorted(spelling(word) for word in expected)
            level = state['level']
            score = run['score'] + (level if passed else 0)
            if not passed:
                state['lives'] -= 1
            won = passed and level == MAX_LEVEL
            finished = won or state['lives'] == 0
            result = {
                'passed': passed, 'won': won, 'finished': finished, 'earned': level if passed else 0,
                'lives': state['lives'], 'score': score, 'words': expected, 'timedOut': timed_out,
            }
            state['result'] = result
            save_run(connection, body.game_id, state, score, finished)
        return result

    @router.post('/next')
    def next_round(body: Attempt, account=Depends(student)):
        with engine.begin() as connection:
            run = locked_run(connection, account['email'], body.game_id)
            state = run['state']
            if state['attempt'] == body.attempt + 1 and state['result'] is None:
                return visible_round(run['id'], state, run['score'])
            if run['finished'] or state['attempt'] != body.attempt or state['result'] is None:
                raise HTTPException(409, 'There is no next round.')
            if state['result']['passed']:
                state['level'] += 1
            state['attempt'] += 1
            state['deadline'] = deadline(state['level'])
            state['result'] = None
            save_run(connection, run['id'], state, run['score'], False)
        return visible_round(run['id'], state, run['score'])

    @router.post('/end')
    def end(body: GameReference, account=Depends(student)):
        with engine.begin() as connection:
            run = locked_run(connection, account['email'], body.game_id)
            state = run['state']
            if run['finished']:
                return state['result']

            result = {
                'passed': False, 'won': False, 'finished': True, 'stopped': True,
                'earned': 0, 'lives': state['lives'], 'score': run['score'], 'words': [],
            }
            state['result'] = result
            save_run(connection, run['id'], state, run['score'], True)
        return result

    @router.get('/leaderboard/{language}')
    def leaderboard(language: Language, account=Depends(student)):
        with engine.begin() as connection:
            scores = connection.execute(text("""
                SELECT a.name, r.category, max(r.score) AS points
                FROM mind_game_runs r JOIN accounts a ON a.email = r.email
                WHERE r.language = :language AND r.finished
                GROUP BY a.email, a.name, r.category
                ORDER BY points DESC, lower(a.name), r.category, a.email
            """), {'language': language}).mappings()
            return [dict(row) for row in scores]

    return router
