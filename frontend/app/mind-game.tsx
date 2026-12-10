import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { api } from './api-client';
import type { StudentLanguage } from './student-space';

const topics = {
  travel: ['Travel', 'Voyage'],
  weather: ['Weather', 'Météo'],
  economy: ['Economy', 'Économie'],
  medicine: ['Medicine', 'Médecine'],
  technology: ['Technology', 'Technologie'],
  psychology: ['Psychology', 'Psychologie'],
  food: ['Food', 'Alimentation'],
  nature: ['Nature', 'Nature'],
  sports: ['Sports', 'Sports'],
  arts: ['Arts', 'Arts'],
} as const;

type Topic = keyof typeof topics;
type Round = {
  gameId: string;
  attempt: number;
  level: number;
  lives: number;
  score: number;
  remainingMs: number;
  answerRemainingMs: number;
  words: string[];
};
type Result = {
  score: number;
  lives: number;
  passed: boolean;
  won: boolean;
  finished: boolean;
  earned: number;
  stopped?: boolean;
  timedOut?: boolean;
  words: string[];
};
type Score = { name: string; category: Topic; points: number };
type Game = { topic: Topic; round: Round; memorizeUntil: number; answerUntil: number; result?: Result };

const messages = {
  en: {
    intro: 'Choose a topic. Memorize the words before they disappear, then type them in any order. You start with four lives. A mistake costs one life and gives you the same words to try again.',
    leaderboard: 'Leaderboard',
    leaderboardInfo: 'Best completed score for each player and topic.',
    noScores: 'No completed games yet.',
    rank: 'Rank',
    name: 'Player',
    topic: 'Topic',
    points: 'Points',
    level: (level: number) => `Level ${level} of 10`,
    lives: (lives: number) => `Lives: ${lives}`,
    score: (points: number) => `Points: ${points}`,
    memorize: 'Memorize these words',
    timer: (seconds: number) => `${seconds} s left`,
    answerTimer: (seconds: number) => `Time to type: ${seconds} s`,
    timeout: 'Time ran out. You lost one life and earned no points for this attempt.',
    endGame: 'End Game',
    stopped: 'You ended the game. Your score was saved to the leaderboard.',
    continue: 'See round result',
    recall: 'Type the words you remember',
    hint: 'Separate the words with spaces, commas, or line breaks. Accents and spelling count.',
    submit: 'Check words',
    passed: (earned: number) => `Level passed. You earned ${earned} ${earned === 1 ? 'point' : 'points'}.`,
    missed: 'You lost one life and earned no points for this attempt.',
    correctWords: 'Words for this level',
    next: 'Next level',
    retry: 'Try the same level',
    win: 'You completed all ten levels!',
    end: 'Game over',
    final: (points: number) => `Final score: ${points} of 55 points`,
    again: 'Play again',
    back: 'Back to game',
    loading: 'Loading…',
    error: 'Something went wrong. Please try again.',
  },
  fr: {
    intro: 'Choisissez un thème. Mémorisez les mots avant qu’ils ne disparaissent, puis écrivez-les dans l’ordre de votre choix. Vous commencez avec quatre vies. Une erreur vous coûte une vie et vous fait rejouer avec les mêmes mots.',
    leaderboard: 'Classement',
    leaderboardInfo: 'Meilleur score par joueur et par thème, parmi les parties terminées.',
    noScores: 'Aucune partie terminée pour le moment.',
    rank: 'Rang',
    name: 'Joueur',
    topic: 'Thème',
    points: 'Points',
    level: (level: number) => `Niveau ${level} sur 10`,
    lives: (lives: number) => `Vies : ${lives}`,
    score: (points: number) => `Points : ${points}`,
    memorize: 'Mémorisez ces mots',
    timer: (seconds: number) => `Encore ${seconds} s`,
    answerTimer: (seconds: number) => `Temps pour écrire : ${seconds} s`,
    timeout: 'Temps écoulé. Vous avez perdu une vie et n’avez gagné aucun point pour cet essai.',
    endGame: 'Terminer la partie',
    stopped: 'Vous avez terminé la partie. Votre score a été enregistré dans le classement.',
    continue: 'Voir le résultat du niveau',
    recall: 'Écrivez les mots dont vous vous souvenez',
    hint: 'Séparez les mots par des espaces, des virgules ou des retours à la ligne. Les accents et l’orthographe comptent.',
    submit: 'Vérifier les mots',
    passed: (earned: number) => `Niveau réussi. Vous avez gagné ${earned} point${earned === 1 ? '' : 's'}.`,
    missed: 'Vous avez perdu une vie et n’avez gagné aucun point pour cet essai.',
    correctWords: 'Mots de ce niveau',
    next: 'Niveau suivant',
    retry: 'Rejouer ce niveau',
    win: 'Vous avez terminé les dix niveaux !',
    end: 'Partie terminée',
    final: (points: number) => `Score final : ${points} points sur 55`,
    again: 'Rejouer',
    back: 'Retour au jeu',
    loading: 'Chargement…',
    error: 'Une erreur est survenue. Veuillez réessayer.',
  },
};

export default function MindGame({ language }: { language: StudentLanguage }) {
  const copy = messages[language];
  const topicLabel = (topic: Topic) => topics[topic][language === 'en' ? 0 : 1];
  const [game, setGame] = useState<Game | null>(null);
  const [scores, setScores] = useState<Score[] | null>(null);
  const [clock, setClock] = useState(0);
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const recall = useRef<HTMLTextAreaElement>(null);

  const seconds = game ? Math.max(0, Math.ceil((game.memorizeUntil - clock) / 1000)) : 0;
  const answerSeconds = game ? Math.max(0, Math.ceil((game.answerUntil - clock) / 1000)) : 0;
  const showingWords = !!game && !game.result && seconds > 0;
  const recalling = !!game && !game.result && !showingWords && answerSeconds > 0;
  const timedOut = !!game && !game.result && !showingWords && answerSeconds === 0;
  const ticking = !!game && !game.result && !timedOut;

  useEffect(() => {
    if (!ticking) return;
    const interval = window.setInterval(() => setClock(performance.now()), 100);
    return () => window.clearInterval(interval);
  }, [ticking]);

  useEffect(() => {
    if (recalling) recall.current?.focus();
  }, [recalling]);

  const run = useCallback(async (action: () => Promise<void>) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError('');
    try {
      await action();
    } catch {
      setError(copy.error);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }, [copy.error]);

  function beginRound(topic: Topic, round: Round) {
    const now = performance.now();
    setAnswer('');
    setClock(now);
    setGame({
      topic, round, memorizeUntil: now + round.remainingMs, answerUntil: now + round.answerRemainingMs,
    });
  }

  function start(topic: Topic) {
    void run(async () => beginRound(topic, await api<Round>('mind-game/start', 'POST', { language, category: topic })));
  }

  const submit = useCallback((words: string[]) => {
    if (!game) return;
    const { gameId, attempt } = game.round;
    void run(async () => {
      const result = await api<Result>('mind-game/answer', 'POST', { game_id: gameId, attempt, words });
      setGame({ ...game, result });
    });
  }, [game, run]);

  useEffect(() => {
    if (timedOut) submit([]);
  }, [timedOut, submit]);

  function checkWords(event: FormEvent) {
    event.preventDefault();
    if (!recalling) return;
    const words = answer.trim().split(/[\s,;]+/u).filter(Boolean);
    // At most one extra entry is needed to establish that a submission is incorrect.
    submit(words.slice(0, 11).map(word => word.length > 80 ? '!' : word));
  }

  function endGame() {
    if (!game) return;
    void run(async () => {
      const result = await api<Result>('mind-game/end', 'POST', { game_id: game.round.gameId });
      setGame({ ...game, result });
    });
  }

  function next() {
    if (!game) return;
    const { gameId, attempt } = game.round;
    void run(async () => beginRound(game.topic, await api<Round>('mind-game/next', 'POST', { game_id: gameId, attempt })));
  }

  function leaderboard() {
    void run(async () => setScores(await api<Score[]>(`mind-game/leaderboard/${language}`)));
  }

  return (
    <div className="mind-game" aria-busy={busy}>
      {scores ? (
        <section aria-labelledby="mind-leaderboard-title">
          <h3 id="mind-leaderboard-title">{copy.leaderboard}</h3>
          <p>{copy.leaderboardInfo}</p>
          {scores.length ? (
            <div className="mind-table-scroll" tabIndex={0} role="region" aria-label={copy.leaderboard}>
              <table>
                <thead><tr>
                  {[copy.rank, copy.name, copy.topic, copy.points].map(label => <th key={label} scope="col">{label}</th>)}
                </tr></thead>
                <tbody>{scores.map((score, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td><td>{score.name}</td><td>{topicLabel(score.category)}</td><td>{score.points}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          ) : <p>{copy.noScores}</p>}
          <button type="button" className="secondary" onClick={() => setScores(null)}>{copy.back}</button>
        </section>
      ) : !game ? (
        <>
          <p>{copy.intro}</p>
          <div className="mind-topics">
            {(Object.keys(topics) as Topic[]).map(topic => (
              <button type="button" key={topic} className="secondary" disabled={busy} onClick={() => start(topic)}>
                {topicLabel(topic)}
              </button>
            ))}
          </div>
          <button type="button" disabled={busy} onClick={leaderboard}>{copy.leaderboard}</button>
        </>
      ) : (
        <>
          <div className="mind-stats">
            <strong>{topicLabel(game.topic)}</strong>
            <span>{copy.level(game.round.level)}</span>
            <span>{copy.lives(game.result?.lives ?? game.round.lives)}</span>
            <span>{copy.score(game.result?.score ?? game.round.score)}</span>
          </div>
          {!game.result?.finished && (
            <button type="button" className="secondary mind-end" disabled={busy} onClick={endGame}>{copy.endGame}</button>
          )}
          {game.result ? (
            <>
              <p role="status">
                {game.result.stopped ? copy.stopped : game.result.passed ? copy.passed(game.result.earned)
                  : game.result.timedOut ? copy.timeout : copy.missed}
              </p>
              {!game.result.passed && !game.result.stopped && (
                <p><strong>{copy.correctWords}:</strong> {game.result.words.join(', ')}</p>
              )}
              {game.result.finished ? (
                <>
                  <h3>{game.result.won ? copy.win : copy.end}</h3>
                  <p>{copy.final(game.result.score)}</p>
                  <div className="actions">
                    <button type="button" className="secondary" disabled={busy} onClick={() => setGame(null)}>{copy.again}</button>
                    <button type="button" disabled={busy} onClick={leaderboard}>{copy.leaderboard}</button>
                  </div>
                </>
              ) : (
                <button type="button" disabled={busy} onClick={next}>
                  {game.result.passed ? copy.next : copy.retry}
                </button>
              )}
            </>
          ) : showingWords ? (
            <>
              <h3>{copy.memorize}</h3>
              <ul className="mind-words">
                {game.round.words.map(word => <li key={word}>{word}</li>)}
              </ul>
              <p className="mind-timer" role="timer">{copy.timer(seconds)}</p>
            </>
          ) : timedOut ? (
            <button type="button" disabled={busy} onClick={() => submit([])}>{copy.continue}</button>
          ) : (
            <form onSubmit={checkWords}>
              <p className="mind-timer" role="timer">{copy.answerTimer(answerSeconds)}</p>
              <label htmlFor="mind-answer">{copy.recall}</label>
              <p className="mind-hint" id="mind-answer-hint">{copy.hint}</p>
              <textarea id="mind-answer" ref={recall} aria-describedby="mind-answer-hint" rows={3}
                autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} maxLength={1000}
                value={answer} onChange={event => setAnswer(event.target.value)} />
              <button type="submit" disabled={busy}>{copy.submit}</button>
            </form>
          )}
        </>
      )}
      {busy && <p role="status">{copy.loading}</p>}
      {error && <p className="message error" role="alert">{error}</p>}
    </div>
  );
}
