'use client';

import { useEffect, useMemo, useState } from 'react';
import { correctAnswer, formatUrl, getTasks, scoresUrl, sections, type Section } from './bank';

const sectionKeys = ['reading', 'listening', 'writing', 'speaking'] as const;
const formats: Record<Section, string> = {
  reading: 'Complete missing words, read everyday messages, and answer questions about academic texts.',
  listening: 'Choose an appropriate reply, then practise with conversations, announcements, and academic talks.',
  writing: 'Build sentences, write an email, and contribute to an academic discussion.',
  speaking: 'Repeat sentences and answer interview questions aloud.',
};

export default function ToeflPractice() {
  const [screen, setScreen] = useState<{ section: Section; form: number } | null>(null);
  return <div className="tef" lang="en">
    <h3>TOEFL iBT</h3>
    {screen ? <>
      <button className="secondary" onClick={() => setScreen(null)}>All TOEFL sections</button>
      <h4>{sections[screen.section].title} · Test {screen.form + 1}</h4>
      <Attempt key={`${screen.section}-${screen.form}`} section={screen.section} form={screen.form} />
    </> : <>
      <div className="tef-grid">
        {sectionKeys.map(section => <section key={section} aria-label={sections[section].title}>
          <h4>{sections[section].title}</h4>
          <p>{sections[section].count} items · {sections[section].minutes} minutes per test</p>
          <p>{formats[section]}</p>
          <div className="tef-actions">{Array.from({ length: sections[section].forms }, (_, form) =>
            <button key={form} className="secondary" onClick={() => setScreen({ section, form })}>Test {form + 1}</button>,
          )}</div>
        </section>)}
      </div>
      <div className="tef-actions">
        <a className="tef-source" href={formatUrl} target="_blank" rel="noreferrer">Official ETS test format</a>
        <a className="tef-source" href={scoresUrl} target="_blank" rel="noreferrer">Official ETS scoring guide</a>
      </div>
    </>}
  </div>;
}

function Attempt({ section, form }: { section: Section; form: number }) {
  const tasks = useMemo(() => getTasks(section, form), [section, form]);
  const { minutes, title } = sections[section];
  const speaking = section === 'speaking';
  const [deadline, setDeadline] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(minutes * 60);
  const [finished, finish] = useState<'manual' | 'expired' | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [orders, setOrders] = useState<Record<number, number[]>>({});
  const [played, setPlayed] = useState<Record<string, boolean>>({});
  const [audioError, setAudioError] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<'idle' | 'busy' | 'error'>('idle');
  const task = tasks[index];
  const audioKey = speaking ? String(index) : task.audio?.join('\n');
  const active = deadline !== null && finished === null;

  useEffect(() => {
    if (!active || deadline === null) return;
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(remaining);
      if (!remaining) finish('expired');
    }, 200);
    return () => window.clearInterval(timer);
  }, [active, deadline]);

  useEffect(() => {
    if (active && audioKey) return () => window.speechSynthesis?.cancel();
  }, [active, audioKey]);

  function play() {
    const speech = window.speechSynthesis;
    if (!speech || typeof SpeechSynthesisUtterance === 'undefined' || !task.audio || audioKey === undefined) {
      setAudioError(true);
      return;
    }
    const english = speech.getVoices().filter(voice => voice.lang.toLowerCase().startsWith('en'));
    if (!english.length && speech.getVoices().length) {
      setAudioError(true);
      return;
    }
    speech.cancel();
    setAudioError(false);
    setPlayed(previous => ({ ...previous, [audioKey]: true }));
    task.audio.forEach((line, position) => {
      const clip = new SpeechSynthesisUtterance(line);
      const voice = english.length ? english[position % Math.min(english.length, 2)] : undefined;
      clip.lang = voice?.lang ?? 'en-US';
      if (voice) clip.voice = voice;
      clip.onerror = event => {
        if (event.error === 'canceled' || event.error === 'interrupted') return;
        speech.cancel();
        setAudioError(true);
        setPlayed(previous => ({ ...previous, [audioKey]: false }));
      };
      speech.speak(clip);
    });
  }

  function canAnswer() {
    if (deadline === null || finished !== null) return false;
    if (Date.now() < deadline) return true;
    finish('expired');
    return false;
  }

  function answer(value: string) {
    if (canAnswer()) setAnswers(previous => ({ ...previous, [index]: value }));
  }

  function order(value: number[]) {
    if (!canAnswer() || !task.tokens) return;
    const tokens = task.tokens;
    setOrders(previous => ({ ...previous, [index]: value }));
    setAnswers(previous => ({ ...previous, [index]: value.map(position => tokens[position]).join(' ') }));
  }

  function move(next: number) {
    setAudioError(false);
    setIndex(next);
  }

  const scored = tasks.flatMap((item, index) => item.answer === undefined ? [] : [{ task: item, index, right: correctAnswer(item, answers[index]) }]);
  const right = scored.filter(item => item.right).length;
  const unanswered = scored.filter(item => !answers[item.index]?.trim()).length;
  const summary = scored.length
    ? `${right} / ${scored.length} correct · ${unanswered} unanswered`
    : `${Object.values(played).filter(Boolean).length} / ${tasks.length} prompts played`;
  const scoreNote = 'ETS reports official scores on a 1–6 scale. This fixed-form practice report uses original academy items and raw marks.';
  const topics = [...new Set(scored.map(item => item.task.type))].map(type => {
    const entries = scored.filter(item => item.task.type === type);
    const count = entries.filter(item => item.right).length;
    return { type, count, total: entries.length, feedback: entries.some(item => answers[item.index]?.trim()) ? count / entries.length >= 0.7 ? 'Strength' : entries[0].task.feedback : 'Unassessed' };
  });

  async function download() {
    setPdfStatus('busy');
    try {
      const { jsPDF } = await import('jspdf');
      const pdf = new jsPDF();
      let y = 18;
      function write(value: string) {
        for (const line of pdf.splitTextToSize(value, 174)) {
          if (y > 280) { pdf.addPage(); y = 18; }
          pdf.text(line, 18, y);
          y += 6;
        }
      }
      write(`TOEFL iBT · ${title} · Test ${form + 1}`);
      write(summary);
      write(scoreNote);
      topics.forEach(item => write(`${item.type} (${item.count}/${item.total}) · ${item.feedback}`));
      tasks.forEach((item, position) => {
        const text = item.source ?? item.audio?.join('\n');
        const previous = tasks[position - 1];
        if (text && text !== (previous?.source ?? previous?.audio?.join('\n'))) write(text);
        write(`${position + 1}. ${item.type} · ${item.prompt}`);
        if (!speaking) write(`Your answer: ${answers[position]?.trim() || 'Unanswered'}`);
        if (item.answer !== undefined) write(`Correct answer: ${item.answer}`);
        write(item.feedback);
        y += 3;
      });
      pdf.save(`toefl-ibt-${section}-${form + 1}.pdf`);
      setPdfStatus('idle');
    } catch {
      setPdfStatus('error');
    }
  }

  if (deadline === null) return <>
    <p>{formats[section]}</p>
    <p>{tasks.length} items · {minutes} minutes. {section === 'listening' ? 'Each recording plays once. A recording can cover several consecutive questions.' : speaking ? 'Each prompt plays once. Respond aloud, on your own or with a teacher.' : 'You can review previous responses before ending the test.'}</p>
    <button onClick={() => setDeadline(Date.now() + minutes * 60_000)}>Start test</button>
  </>;

  if (finished !== null) return <>
    <h4>Practice results</h4>
    {finished === 'expired' && <p role="status">Time is up.</p>}
    <p><strong>{summary}</strong></p>
    <p>{scoreNote} <a className="tef-source" href={scoresUrl} target="_blank" rel="noreferrer">ETS scoring guide</a></p>
    {topics.length > 0 && <>
      <h4>Strengths and areas to improve</h4>
      <ul>{topics.map(item => <li key={item.type}><strong>{item.type} ({item.count}/{item.total}).</strong> {item.feedback}</li>)}</ul>
    </>}
    {(section === 'writing' || speaking) && <p>Review your production using the guidance below, or ask a teacher for feedback on its accuracy, clarity, and development.</p>}
    <h4>Corrections and review</h4>
    <button disabled={pdfStatus === 'busy'} onClick={download}>Download corrections as PDF</button>
    {pdfStatus === 'error' && <p role="alert">The PDF could not be downloaded. Try again.</p>}
    {tasks.map((item, position) => {
      const text = item.source ?? item.audio?.join('\n');
      const previous = tasks[position - 1];
      return <article key={position} className="tef-correction">
        <p><strong>{position + 1}. {item.type} · {item.prompt}</strong></p>
        {text && text !== (previous?.source ?? previous?.audio?.join('\n')) && (
          <details><summary>{item.audio ? 'Transcript' : 'Source text'}</summary><p className="delf-document">{text}</p></details>
        )}
        {!speaking && <p className="delf-document">Your answer: {answers[position]?.trim() || 'Unanswered'}</p>}
        {item.answer !== undefined && <p>Correct answer: {item.answer}</p>}
        <p>{item.feedback}</p>
      </article>;
    })}
  </>;

  const selected = orders[index] ?? [];
  return <>
    <div className="tef-actions">
      <strong role="timer" aria-label="Time remaining">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</strong>
      <button className="end-test" onClick={() => finish(Date.now() >= deadline ? 'expired' : 'manual')}>End test</button>
    </div>
    <p>Item {index + 1} / {tasks.length}</p>
    <h4>{task.type}</h4>
    {task.source && <blockquote className="delf-document">{task.source}</blockquote>}
    {audioKey !== undefined && <>
      <button className="secondary" disabled={played[audioKey]} onClick={play}>{played[audioKey] ? 'Recording already started' : 'Play recording'}</button>
      {audioError && <p role="alert">Audio is unavailable. Check that an English voice is enabled on this device.</p>}
    </>}
    {task.choices ? (
      <fieldset key={index}>
        <legend>{task.prompt}</legend>
        {task.choices.map(option => <label className="tef-choice" key={option}>
          <input type="radio" name="toefl-choice" checked={answers[index] === option} onChange={() => answer(option)} />{option}
        </label>)}
      </fieldset>
    ) : task.tokens ? <>
      <p>{task.prompt}</p>
      <p aria-live="polite">{answers[index] || 'Choose the phrases in order to build your answer.'}</p>
      <div className="tef-actions">
        {task.tokens.map((token, position) => <button key={position} className="secondary" disabled={selected.includes(position)} onClick={() => order([...selected, position])}>{token}</button>)}
      </div>
      <button className="secondary" disabled={!selected.length} onClick={() => order(selected.slice(0, -1))}>Undo last phrase</button>
    </> : speaking ? <p>{task.prompt}</p> : (
      <label>{task.prompt}{section === 'writing'
        ? <textarea rows={9} value={answers[index] ?? ''} onChange={event => answer(event.target.value)} />
        : <input value={answers[index] ?? ''} onChange={event => answer(event.target.value)} autoComplete="off" />}
      </label>
    )}
    <div className="tef-actions">
      <button className="secondary" disabled={index === 0} onClick={() => move(index - 1)}>Previous</button>
      {index < tasks.length - 1
        ? <button className="secondary" onClick={() => move(index + 1)}>Next</button>
        : <button onClick={() => finish(Date.now() >= deadline ? 'expired' : 'manual')}>View results</button>}
    </div>
  </>;
}
