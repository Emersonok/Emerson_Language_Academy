import os, secrets, hashlib, hmac, time
from contextlib import asynccontextmanager
import httpx
from fastapi import FastAPI, HTTPException, Request, Response, Depends
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import create_engine, text

ADMIN=os.environ['ADMIN_EMAIL'].lower()
KEY=os.environ['AUTH_SECRET'].encode()
assert len(KEY)>=32
url=os.environ['DATABASE_URL'].replace('postgresql://','postgresql+psycopg://',1)
engine=create_engine(url,pool_pre_ping=True)
def digest(value): return hmac.new(KEY,value.encode(),hashlib.sha256).hexdigest()
def guard(r):
    if not hmac.compare_digest(r.headers.get('x-proxy-secret',''),os.environ['PROXY_SECRET']): raise HTTPException(403)
@asynccontextmanager
async def lifespan(app):
    with engine.begin() as c:
        c.execute(text("CREATE TABLE IF NOT EXISTS accounts (email text PRIMARY KEY, name text NOT NULL, role text NOT NULL CHECK(role IN ('admin','student')), active boolean NOT NULL DEFAULT true)"))
        c.execute(text('CREATE TABLE IF NOT EXISTS codes (email text PRIMARY KEY REFERENCES accounts(email), hash text NOT NULL, expires bigint NOT NULL, sent bigint NOT NULL, attempts int NOT NULL DEFAULT 0)'))
        c.execute(text('CREATE TABLE IF NOT EXISTS sessions (hash text PRIMARY KEY, email text REFERENCES accounts(email), expires bigint NOT NULL)'))
        c.execute(text("INSERT INTO accounts(email,name,role) VALUES (:e,'Administrator','admin') ON CONFLICT(email) DO NOTHING"),{'e':ADMIN})
    yield
app=FastAPI(lifespan=lifespan,docs_url=None,redoc_url=None,openapi_url=None)
@app.get('/health')
def health(): return {'status':'ok'}
class Email(BaseModel): email: EmailStr
class Verify(Email): code:str=Field(pattern=r'^\d{6}$')
class Student(Email): name:str=Field(min_length=1,max_length=100)
class Active(BaseModel): active:bool

def current(r:Request):
    guard(r)
    with engine.begin() as c:
        a=c.execute(text('SELECT a.email,a.name,a.role FROM sessions s JOIN accounts a ON a.email=s.email WHERE s.hash=:h AND s.expires>:t AND a.active'),{'h':digest(r.cookies.get('academy_session','')),'t':int(time.time())}).mappings().first()
    if not a: raise HTTPException(401,'Please sign in')
    return dict(a)
def admin(a=Depends(current)):
    if a['role']!='admin': raise HTTPException(403)
    return a
@app.post('/auth/request')
def request_code(body:Email,r:Request):
    guard(r); e=str(body.email).lower(); now=int(time.time()); code=f'{secrets.randbelow(1000000):06d}'
    with engine.begin() as c:
        a=c.execute(text('SELECT active FROM accounts WHERE email=:e FOR UPDATE'),{'e':e}).first()
        if not a or not a.active: return {'ok':True}
        old=c.execute(text('SELECT sent FROM codes WHERE email=:e'),{'e':e}).first()
        if old and now-old.sent<60: return {'ok':True}
        c.execute(text('INSERT INTO codes(email,hash,expires,sent,attempts) VALUES (:e,:h,:x,:t,0) ON CONFLICT(email) DO UPDATE SET hash=excluded.hash,expires=excluded.expires,sent=excluded.sent,attempts=0'),{'e':e,'h':digest(e+':'+code),'x':now+600,'t':now})
    try:
        res=httpx.post('https://api.resend.com/emails',headers={'Authorization':'Bearer '+os.environ['RESEND_API_KEY']},json={'from':os.environ['EMAIL_FROM'],'to':[e],'subject':'Your Emerson Language Academy code','text':f'Your sign-in code is {code}. It expires in 10 minutes. Do not share it.'},timeout=15)
        res.raise_for_status()
    except httpx.HTTPError:
        with engine.begin() as c: c.execute(text('DELETE FROM codes WHERE email=:e AND hash=:h'),{'e':e,'h':digest(e+':'+code)})
        raise HTTPException(503,'Email delivery unavailable. Try again later.')
    return {'ok':True}
@app.post('/auth/verify')
def verify(body:Verify,r:Request,response:Response):
    guard(r); e=str(body.email).lower(); now=int(time.time()); token=secrets.token_urlsafe(32); valid=False
    with engine.begin() as c:
        a=c.execute(text('SELECT active FROM accounts WHERE email=:e FOR UPDATE'),{'e':e}).first()
        row=c.execute(text('SELECT * FROM codes WHERE email=:e FOR UPDATE'),{'e':e}).mappings().first()
        if a and a.active and row and row['expires']>now and row['attempts']<5:
            valid=hmac.compare_digest(row['hash'],digest(e+':'+body.code))
            if valid:
                c.execute(text('DELETE FROM codes WHERE email=:e'),{'e':e})
                c.execute(text('DELETE FROM sessions WHERE expires<=:t'),{'t':now})
                c.execute(text('INSERT INTO sessions VALUES (:h,:e,:x)'),{'h':digest(token),'e':e,'x':now+86400*7})
            else: c.execute(text('UPDATE codes SET attempts=attempts+1 WHERE email=:e'),{'e':e})
    if not valid: raise HTTPException(401,'Invalid or expired code')
    response.set_cookie('academy_session',token,httponly=True,secure=True,samesite='lax',max_age=604800,path='/')
    return {'ok':True}
@app.get('/me')
def me(a=Depends(current)): return a
@app.post('/auth/logout')
def logout(r:Request,response:Response):
    guard(r)
    with engine.begin() as c: c.execute(text('DELETE FROM sessions WHERE hash=:h'),{'h':digest(r.cookies.get('academy_session',''))})
    response.delete_cookie('academy_session',path='/',secure=True,httponly=True,samesite='lax'); return {'ok':True}
@app.get('/students')
def students(a=Depends(admin)):
    with engine.begin() as c: return [dict(x) for x in c.execute(text("SELECT email,name,active FROM accounts WHERE role='student' ORDER BY name")).mappings()]
@app.post('/students',status_code=201)
def create_student(b:Student,a=Depends(admin)):
    with engine.begin() as c:
        result=c.execute(text("INSERT INTO accounts(email,name,role) VALUES (:e,:n,'student') ON CONFLICT DO NOTHING"),{'e':str(b.email).lower(),'n':b.name.strip()})
        if not result.rowcount: raise HTTPException(409,'Account already exists')
    return {'ok':True}
@app.patch('/students/{email}')
def change(email:str,b:Active,a=Depends(admin)):
    with engine.begin() as c:
        result=c.execute(text("UPDATE accounts SET active=:a WHERE email=:e AND role='student'"),{'a':b.active,'e':email.lower()})
        if not result.rowcount: raise HTTPException(404)
        if not b.active:
            for table in ('sessions','codes'): c.execute(text(f'DELETE FROM {table} WHERE email=:e'),{'e':email.lower()})
    return {'ok':True}
