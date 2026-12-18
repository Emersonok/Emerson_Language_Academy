'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { api, ApiError } from './api-client';
import StudentSpace, { studentCopy, type StudentLanguage } from './student-space';

const languageKey = 'academy-student-language';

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
  const [loadFailed, setLoadFailed] = useState(false);
  const [language, setLanguage] = useState<StudentLanguage | null>(null);

  function selectLanguage(next: StudentLanguage | null) {
    setLanguage(next);
    try {
      if (next) sessionStorage.setItem(languageKey, next);
      else sessionStorage.removeItem(languageKey);
    } catch {
      // Keep the active selection when browser storage is unavailable.
    }
  }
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

  const loadSession = useCallback(async () => {
    setLoading(true);
    setLoadFailed(false);
    try {
      try {
        await refresh();
      } catch (failure) {
        const retryable = failure instanceof TypeError ||
          (failure instanceof ApiError && [502, 503, 504].includes(failure.status));
        if (!retryable) throw failure;
        await refresh();
      }
    } catch (failure) {
      if (!(failure instanceof ApiError && failure.status === 401)) setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  }, [refresh]);

  useEffect(() => {
    if (!isAdminPortal) {
      try {
        const savedLanguage = sessionStorage.getItem(languageKey);
        if (savedLanguage === 'en' || savedLanguage === 'fr') setLanguage(savedLanguage);
      } catch {
        // Session loading also works without browser storage.
      }
    }
    void loadSession();
  }, [isAdminPortal, loadSession]);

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
      selectLanguage(null);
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
    <main lang={user?.role === 'student' ? language ?? 'en' : 'en'}>
      <header>
        <div className="brand">
          <span className="mark">E</span>
          <div><strong>Emerson</strong><small>LANGUAGE ACADEMY</small></div>
        </div>
        <nav className="portal-nav" aria-label={user?.role === 'student' && language === 'fr' ? 'Portails de l’académie' : 'Academy portals'}>
          {isAdminPortal && <Link href="/">Student portal</Link>}
          {!isAdminPortal && <a href="/admin">
            {user?.role === 'student' && language === 'fr' ? 'Admin ? Connectez-vous ici' : 'Admin? Sign in here'}
          </a>}
          {user && <button className="secondary" disabled={busy} onClick={() => run(async () => {
            await api('auth/logout', 'POST');
            if (user.role === 'student') selectLanguage(null);
            setUser(null);
            setStudents([]);
          })}>{user.role === 'student' && language ? studentCopy[language].signOut : 'Sign out'}</button>}
        </nav>
      </header>

      {loading ? <section className="panel" role="status">Connecting to the academy… The first connection may take a moment.</section> : loadFailed ? (
        <section className="panel">
          <p role="alert">Could not connect to the academy. Please try again.</p>
          <button type="button" onClick={() => void loadSession()}>Try again</button>
        </section>
      ) : !user ? (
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
      ) : user.role === 'student' ? (
        <>
          <StudentSpace name={user.name} language={language} onLanguageChange={selectLanguage} />
          {messages}
        </>
      ) : (
        <div className="dashboard">
          <p className="eyebrow">ADMINISTRATION</p>
          <h1>Welcome, {user.name}.</h1>
          <p>{user.email}</p>
          {messages}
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
        </div>
      )}
      <footer>Emerson Language Academy · {user?.role === 'student' && language === 'fr' ? 'Apprenez en toute confiance' : 'Learn with confidence'}</footer>
    </main>
  );
}
