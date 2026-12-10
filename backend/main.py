import hashlib
import hmac
import os
import secrets
import time
from contextlib import asynccontextmanager
from functools import partial

from fastapi import Depends, FastAPI, HTTPException, Request, Response
from google.auth import exceptions as google_exceptions
from google.auth.transport import requests as google_requests
from google.oauth2 import id_token
from pydantic import BaseModel, EmailStr, Field, field_validator
from sqlalchemy import create_engine, text

from mind_game import initialize_mind_game, mind_game_router

ADMIN = os.environ['ADMIN_EMAIL'].strip().lower()
GOOGLE_CLIENT_ID = os.environ['GOOGLE_CLIENT_ID'].strip()
KEY = os.environ['AUTH_SECRET'].encode()
PROXY_SECRET = os.environ['PROXY_SECRET'].encode()
if not ADMIN or not GOOGLE_CLIENT_ID or len(KEY) < 32 or not PROXY_SECRET:
    raise RuntimeError('Authentication configuration is incomplete')

COOKIE = 'academy_session'
SESSION_SECONDS = 7 * 86400
url = os.environ['DATABASE_URL'].replace('postgresql://', 'postgresql+psycopg://', 1)
engine = create_engine(url, pool_pre_ping=True)


def session_hash(token, role):
    identity = ADMIN if role == 'admin' else ''
    return hmac.new(KEY, f'google-student-v1:{role}:{identity}:{token}'.encode(), hashlib.sha256).hexdigest()


def guard(request: Request):
    supplied = request.headers.get('x-proxy-secret', '').encode()
    if not hmac.compare_digest(supplied, PROXY_SECRET):
        raise HTTPException(403)


@asynccontextmanager
async def lifespan(app):
    with engine.begin() as connection:
        connection.execute(text("""
            CREATE TABLE IF NOT EXISTS accounts (
                email text PRIMARY KEY, name text NOT NULL,
                role text NOT NULL CHECK(role IN ('admin','student')),
                active boolean NOT NULL DEFAULT true
            )
        """))
        connection.execute(text("""
            CREATE TABLE IF NOT EXISTS sessions (
                hash text PRIMARY KEY, email text REFERENCES accounts(email), expires bigint NOT NULL
            )
        """))
        initialize_mind_game(connection)
        connection.execute(text('DROP TABLE IF EXISTS codes'))
        connection.execute(text("""
            INSERT INTO accounts(email, name, role)
            VALUES (:email, 'Administrator', 'admin') ON CONFLICT(email) DO NOTHING
        """), {'email': ADMIN})
    yield


app = FastAPI(lifespan=lifespan, docs_url=None, redoc_url=None, openapi_url=None)


@app.get('/health')
def health():
    return {'status': 'ok'}


class Email(BaseModel):
    email: EmailStr


class GoogleCredential(BaseModel):
    credential: str = Field(min_length=1, max_length=8192)


class Student(Email):
    name: str = Field(min_length=1, max_length=100)

    @field_validator('name', mode='before')
    @classmethod
    def strip_name(cls, value):
        return value.strip() if isinstance(value, str) else value


class Active(BaseModel):
    active: bool


def request_hashes(request):
    token = request.cookies.get(COOKIE, '')
    return {'student_hash': session_hash(token, 'student'), 'admin_hash': session_hash(token, 'admin')}


def current(request: Request):
    guard(request)
    with engine.begin() as connection:
        account = connection.execute(text("""
            SELECT a.email, a.name, a.role
            FROM sessions s JOIN accounts a ON a.email = s.email
            WHERE s.expires > :now AND a.active AND (
                (a.role = 'student' AND a.email <> :admin AND s.hash = :student_hash)
                OR (a.role = 'admin' AND a.email = :admin AND s.hash = :admin_hash)
            )
        """), {'now': int(time.time()), 'admin': ADMIN, **request_hashes(request)}).mappings().first()
    if not account:
        raise HTTPException(401, 'Please sign in')
    return dict(account)


def admin(account=Depends(current)):
    if account['role'] != 'admin':
        raise HTTPException(403, 'Administrator access required')
    return account


def issue_session(connection, request, response, email, role):
    now = int(time.time())
    token = secrets.token_urlsafe(32)
    connection.execute(text('DELETE FROM sessions WHERE expires <= :now'), {'now': now})
    revoke_request_session(connection, request)
    connection.execute(text("""
        INSERT INTO sessions(hash, email, expires) VALUES (:hash, :email, :expires)
    """), {'hash': session_hash(token, role), 'email': email, 'expires': now + SESSION_SECONDS})
    response.set_cookie(
        COOKIE, token, httponly=True, secure=True, samesite='lax', max_age=SESSION_SECONDS, path='/'
    )


def revoke_request_session(connection, request):
    connection.execute(text('DELETE FROM sessions WHERE hash IN (:student_hash, :admin_hash)'),
                       request_hashes(request))


@app.post('/auth/student', dependencies=[Depends(guard)])
def student_login(body: Email, request: Request, response: Response):
    email = str(body.email).strip().lower()
    with engine.begin() as connection:
        account = connection.execute(text("""
            SELECT active FROM accounts WHERE email = :email AND role = 'student' FOR UPDATE
        """), {'email': email}).first()
        if email == ADMIN or account is None:
            raise HTTPException(404, 'This email is not registered as a student. Contact your teacher.')
        if not account.active:
            raise HTTPException(403, 'This student account is disabled. Contact your teacher.')
        issue_session(connection, request, response, email, 'student')
    return {'ok': True}


@app.post('/auth/google', dependencies=[Depends(guard)])
def google_login(body: GoogleCredential, request: Request, response: Response):
    try:
        fetch_certificates = partial(google_requests.Request(), timeout=10)
        claims = id_token.verify_oauth2_token(body.credential, fetch_certificates, GOOGLE_CLIENT_ID)
    except google_exceptions.TransportError:
        raise HTTPException(503, 'Google sign-in is temporarily unavailable. Please try again.')
    except (ValueError, TypeError, google_exceptions.GoogleAuthError):
        raise HTTPException(401, 'Google could not verify this sign-in. Please try again.')

    email = claims.get('email')
    if not isinstance(email, str) or email.strip().lower() != ADMIN or claims.get('email_verified') is not True:
        raise HTTPException(403, 'Use the Google account configured for the administrator.')

    with engine.begin() as connection:
        account = connection.execute(text("""
            SELECT active FROM accounts WHERE email = :email AND role = 'admin' FOR UPDATE
        """), {'email': ADMIN}).first()
        if account is None or not account.active:
            raise HTTPException(403, 'The configured administrator account is unavailable.')
        issue_session(connection, request, response, ADMIN, 'admin')
    return {'ok': True}


@app.get('/me')
def me(account=Depends(current)):
    return account


@app.post('/auth/logout', dependencies=[Depends(guard)])
def logout(request: Request, response: Response):
    with engine.begin() as connection:
        revoke_request_session(connection, request)
    response.delete_cookie(COOKIE, path='/', secure=True, httponly=True, samesite='lax')
    return {'ok': True}


@app.get('/students', dependencies=[Depends(admin)])
def students():
    with engine.begin() as connection:
        return [dict(row) for row in connection.execute(text("""
            SELECT email, name, active FROM accounts WHERE role = 'student' ORDER BY name
        """)).mappings()]


@app.post('/students', status_code=201, dependencies=[Depends(admin)])
def create_student(body: Student):
    email = str(body.email).strip().lower()
    if email == ADMIN:
        raise HTTPException(409, 'This email is reserved for the administrator.')
    with engine.begin() as connection:
        result = connection.execute(text("""
            INSERT INTO accounts(email, name, role) VALUES (:email, :name, 'student')
            ON CONFLICT DO NOTHING
        """), {'email': email, 'name': body.name})
        if not result.rowcount:
            raise HTTPException(409, 'Account already exists.')
    return {'ok': True}


def revoke_student_sessions(connection, email):
    connection.execute(text('DELETE FROM sessions WHERE email = :email'), {'email': email})


@app.patch('/students/{email:path}', dependencies=[Depends(admin)])
def change_student(email: str, body: Active):
    email = email.strip().lower()
    with engine.begin() as connection:
        result = connection.execute(text("""
            UPDATE accounts SET active = :active WHERE email = :email AND role = 'student'
        """), {'active': body.active, 'email': email})
        if not result.rowcount:
            raise HTTPException(404, 'Student account not found.')
        if not body.active:
            revoke_student_sessions(connection, email)
    return {'ok': True}


@app.delete('/students/{email:path}', dependencies=[Depends(admin)])
def remove_student(email: str):
    email = email.strip().lower()
    with engine.begin() as connection:
        account = connection.execute(text("""
            SELECT email FROM accounts WHERE email = :email AND role = 'student' FOR UPDATE
        """), {'email': email}).first()
        if account is None:
            raise HTTPException(404, 'Student account not found.')
        revoke_student_sessions(connection, email)
        connection.execute(text('DELETE FROM accounts WHERE email = :email'), {'email': email})
    return {'ok': True}


app.include_router(mind_game_router(engine, current))
