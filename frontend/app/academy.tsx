'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';

type Account = { email: string; name: string; role: 'admin' | 'student' };
type Student = { email: string; name: string; active: boolean };
type GoogleIdentity = {
  initialize: (options: {
    client_id: string;
    ux_mode: 'popup';
    callback: (result: { credential: string }) => void;
  }) => void;
  renderButton: (element: HTMLElement, options: { theme: 'outline'; size: 'large' }) => void;
};

declare global {
  interface Window {
    google?: { accounts: { id: GoogleIdentity } };
  }
}

class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

async function api<T = unknown>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const response = await fetch('/api/' + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store',
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(typeof data?.detail === 'string' ? data.detail : 'Request failed. Please try again.', response.status);
  }
  return data;
}

function GoogleSignIn({ signIn, busy }: { signIn: (credential: string) => void; busy: boolean }) {
  const button = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState('Loading Google sign-in…');
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  function renderButton() {
    const identity = window.google?.accounts.id;
    if (!clientId || !identity || !button.current) {
      setStatus('Google sign-in is unavailable. Reload to try again.');
      return;
    }
    identity.initialize({
      client_id: clientId,
      ux_mode: 'popup',
      callback: ({ credential }) => signIn(credential),
    });
    button.current.replaceChildren();
    identity.renderButton(button.current, { theme: 'outline', size: 'large' });
    setStatus('');
  }

  return (
    <div className="admin-sign-in">
      {clientId ? (
        <>
          <Script
            src="https://accounts.google.com/gsi/client"
            onReady={renderButton}
            onError={() => setStatus('Google sign-in could not load. Reload to try again.')}
          />
          {status && <p role="status">{status}</p>}
          <div ref={button} inert={busy} />
        </>
      ) : <p>Google sign-in is unavailable.</p>}
    </div>
  );
}

export default function Academy({ portal }: { portal: Account['role'] }) {
  const isAdminPortal = portal === 'admin';
  const [user, setUser] = useState<Account | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');

  const refreshStudents = useCallback(async () => {
    setStudents(await api<Student[]>('students'));
  }, []);

  const refresh = useCallback(async () => {
    const account = await api<Account>('me');
    setUser(account.role === portal ? account : null);
    if (account.role === portal && isAdminPortal) await refreshStudents();
  }, [isAdminPortal, portal, refreshStudents]);

  useEffect(() => {
    refresh().catch((failure: unknown) => {
      if (!(failure instanceof ApiError && failure.status === 401)) {
        setError('Could not load your academy. Please try again.');
      }
    }).finally(() => setLoading(false));
  }, [refresh]);

  const run = useCallback(async (action: () => Promise<void>) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await action();
    } catch (failure) {
      if (failure instanceof ApiError && failure.status === 401) {
        setUser(null);
        setStudents([]);
      }
      setError(failure instanceof Error ? failure.message : 'Request failed. Please try again.');
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }, []);

  const googleSignIn = useCallback((credential: string) => {
    void run(async () => {
      await api('auth/google', 'POST', { credential });
      await refresh();
    });
  }, [refresh, run]);

  function studentSignIn(event: FormEvent) {
    event.preventDefault();
    void run(async () => {
      await api('auth/student', 'POST', { email });
      await refresh();
      setEmail('');
    });
  }

  function addStudent(event: FormEvent) {
    event.preventDefault();
    void run(async () => {
      await api('students', 'POST', { name, email: studentEmail });
      setName('');
      setStudentEmail('');
      await refreshStudents();
      setNotice('Student account created.');
    });
  }

  function removeStudent(student: Student) {
    if (!window.confirm(`Remove ${student.name} (${student.email}) from the academy?`)) return;
    void run(async () => {
      await api('students/' + encodeURIComponent(student.email), 'DELETE');
      await refreshStudents();
      setNotice('Student account removed.');
    });
  }

  const messages = (
    <>
      {error && <p role="alert" className="message error">{error}</p>}
      {notice && <p role="status" className="message">{notice}</p>}
    </>
  );

  return (
    <main>
      <header>
        <div className="brand">
          <span className="mark">E</span>
          <div><strong>Emerson</strong><small>LANGUAGE ACADEMY</small></div>
        </div>
        <nav className="portal-nav" aria-label="Academy portals">
          {isAdminPortal ? <Link href="/">Student portal</Link> : <a href="/admin">Admin? Sign in here</a>}
          {user && <button className="secondary" disabled={busy} onClick={() => run(async () => {
            await api('auth/logout', 'POST');
            setUser(null);
            setStudents([]);
          })}>Sign out</button>}
        </nav>
      </header>

      {loading ? <section className="panel" role="status">Loading your academy…</section> : !user ? (
        <div className="login">
          <section className="intro">
            <p className="eyebrow">ENGLISH · FRANÇAIS</p>
            <h1>Open a world of possibilities.</h1>
            <p>Your personal space to learn, practise and grow in English and French.</p>
            <div className="tags"><span>English</span><span>Français</span></div>
          </section>
          <section className="panel" aria-busy={busy}>
            <p className="eyebrow">MEMBER PORTAL</p>
            {isAdminPortal ? (
              <>
                <h2>Administrator sign-in</h2>
                <p>Use your academy administrator Google account.</p>
                <GoogleSignIn busy={busy} signIn={googleSignIn} />
              </>
            ) : (
              <>
                <h2>Student sign-in</h2>
                <p>Enter the email address registered by your teacher.</p>
                <form onSubmit={studentSignIn}>
                  <label>
                    Email address
                    <input type="email" autoComplete="email" required value={email}
                      onChange={event => setEmail(event.target.value)} placeholder="you@example.com" />
                  </label>
                  <button disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
                </form>
                <small>Accounts are created by your teacher.</small>
              </>
            )}
            {messages}
          </section>
        </div>
      ) : (
        <div className="dashboard">
          <p className="eyebrow">{user.role === 'admin' ? 'ADMINISTRATION' : 'STUDENT PORTAL'}</p>
          <h1>Welcome, {user.name}.</h1>
          <p>{user.email}</p>
          {messages}
          {user.role === 'admin' ? (
            <>
              <section className="panel">
                <h2>Add a student</h2>
                <form onSubmit={addStudent}>
                  <label>Full name<input required maxLength={100} value={name} onChange={event => setName(event.target.value)} /></label>
                  <label>Email<input required type="email" value={studentEmail} onChange={event => setStudentEmail(event.target.value)} /></label>
                  <button disabled={busy}>Create account</button>
                </form>
              </section>
              <section className="panel">
                <h2>Students ({students.length})</h2>
                {students.length === 0 ? <p>No students yet.</p> : students.map(student => (
                  <div className="student" key={student.email}>
                    <div>
                      <strong>{student.name}</strong>
                      <small>{student.email} · {student.active ? 'Active' : 'Disabled'}</small>
                    </div>
                    <div className="actions">
                      <button className="secondary" disabled={busy} onClick={() => run(async () => {
                        await api('students/' + encodeURIComponent(student.email), 'PATCH', { active: !student.active });
                        await refreshStudents();
                        setNotice(student.active ? 'Student account disabled.' : 'Student account reactivated.');
                      })}>{student.active ? 'Disable' : 'Reactivate'}</button>
                      <button className="secondary" disabled={busy} onClick={() => removeStudent(student)}>Remove</button>
                    </div>
                  </div>
                ))}
              </section>
            </>
          ) : (
            <section className="panel">
              <h2>Your learning space</h2>
              <p>Lessons and practice activities will appear here when available.</p>
            </section>
          )}
        </div>
      )}
      <footer>Emerson Language Academy · Learn with confidence</footer>
    </main>
  );
}
