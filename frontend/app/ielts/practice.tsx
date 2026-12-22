'use client';

import { useEffect, useMemo, useState } from 'react';
import { formCount, getParts, isCorrect, official, referenceBand, scoringGuide, sections, type Skill } from './bank';
import Production from './production';

type Section = Skill | 'speaking' | 'writing';
const labels = { listening: 'Listening', reading: 'Academic Reading', writing: 'Academic Writing', speaking: 'Speaking' };

export default function IeltsPractice() {
  const [screen, setScreen] = useState<{ section: Section; form: number } | null>(null);
  return <div className="tef" lang="en">
    <h3>IELTS Academic</h3>
    {screen ? <>
      <button className="secondary" onClick={() => setScreen(null)}>All IELTS sections</button>
      <h4>{labels[screen.section]}{(screen.section === 'listening' || screen.section === 'reading') && ` · Test ${screen.form + 1}`}</h4>
      {screen.section === 'listening' || screen.section === 'reading'
        ? <IeltsQuiz key={`${screen.section}-${screen.form}`} skill={screen.section} form={screen.form} />
        : <Production key={screen.section} speaking={screen.section === 'speaking'} />}
    </> : <>
      <div className="tef-grid">
        {(['listening', 'reading'] as const).map(section => <section key={section} aria-label={labels[section]}>
          <h4>{labels[section]}</h4>
          <p>40 questions · {sections[section].minutes} minutes</p>
          <div className="tef-actions">{Array.from({ length: formCount }, (_, form) => (
            <button key={form} onClick={() => setScreen({ section, form })}>Test {form + 1}</button>
          ))}</div>
        </section>)}
        <section><h4>Academic Writing</h4><p>Two timed tasks per practice test</p><button onClick={() => setScreen({ section: 'writing', form: 0 })}>Practise writing</button></section>
        <section><h4>Speaking</h4><p>Interview, cue card and discussion</p><button onClick={() => setScreen({ section: 'speaking', form: 0 })}>Practise speaking</button></section>
      </div>
      <div className="tef-actions">
        <a className="tef-source" href={official} target="_blank" rel="noreferrer">Official test format</a>
        <a className="tef-source" href="https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf" target="_blank" rel="noreferrer">Writing band descriptors</a>
        <a className="tef-source" href="https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-speaking-band-descriptors.pdf" target="_blank" rel="noreferrer">Speaking band descriptors</a>
      </div>
    </>}
  </div>;
}

const guidance: Record<string, string> = {
  'Names, numbers and details': 'Check numbers, spelling and the requested answer format.',
  'Purpose and context': 'Identify the speaker’s goal and distinguish it from background information.',
  'Evidence and limitations': 'Listen for qualifications and contrast markers near the end of a recording.',
  'Locating information': 'Scan for names and repeated concepts, then check nearby sentences.',
  'Identifying claims': 'Distinguish an explicitly contradicted statement from an issue the passage does not discuss.',
  'Understanding the argument': 'Separate findings, explanations and the author’s recommendation.',
};

function IeltsQuiz({ skill, form }: { skill: Skill; form: number }) {
  const parts = useMemo(() => getParts(skill, form), [skill, form]);
  const questions = useMemo(() => parts.flatMap((part, section) => part.questions.map(item => ({ ...item, section }))), [parts]);
  const listening = skill === 'listening';
  const minutes = sections[skill].minutes;
  const [deadline, setDeadline] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(minutes * 60);
  const [finished, finish] = useState<'manual' | 'expired' | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [played, setPlayed] = useState<Record<number, boolean>>({});
  const [audioError, setAudioError] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<'idle' | 'busy' | 'error'>('idle');
  const question = questions[index];
  const part = parts[question.section];
  const active = deadline !== null && !finished;

  useEffect(() => {
    if (!active || deadline === null) return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(left);
      if (!left) finish('expired');
    }, 250);
    return () => window.clearInterval(timer);
  }, [active, deadline]);

  useEffect(() => {
    if (listening && active) return () => window.speechSynthesis?.cancel();
  }, [active, listening, question.section]);

  function play() {
    const speech = window.speechSynthesis;
    if (!speech || typeof SpeechSynthesisUtterance === 'undefined' || !part.speech) {
      setAudioError(true);
      return;
    }
    const voices = speech.getVoices();
    const english = voices.filter(voice => voice.lang.toLowerCase().startsWith('en'));
    if (voices.length && !english.length) {
      setAudioError(true);
      return;
    }
    setAudioError(false);
    setPlayed(previous => ({ ...previous, [question.section]: true }));
    speech.cancel();
    part.speech.forEach((line, index) => {
      const voice = english[index % Math.min(2, english.length)];
      const clip = new SpeechSynthesisUtterance(line);
      clip.lang = voice?.lang ?? 'en-GB';
      if (voice) clip.voice = voice;
      clip.onerror = event => {
        if (event.error === 'canceled' || event.error === 'interrupted') return;
        speech.cancel();
        setAudioError(true);
        setPlayed(previous => ({ ...previous, [question.section]: false }));
      };
      speech.speak(clip);
    });
  }

  function answer(value: string) {
    if (deadline === null) return;
    if (Date.now() >= deadline) finish('expired');
    else setAnswers(previous => ({ ...previous, [index]: value }));
  }

  function move(next: number) {
    if (questions[next].section !== question.section) setAudioError(false);
    setIndex(next);
  }

  const checked = questions.map((item, index) => isCorrect(item, answers[index]));
  const correct = checked.filter(Boolean).length;
  const summary = `${correct} / ${questions.length} correct · ${questions.filter((_, index) => !answers[index]?.trim()).length} unanswered`;
  const band = referenceBand(skill, correct);
  const note = 'The band reference uses IELTS’s published average raw-score anchors. Score boundaries vary by test version. This practice result uses academy questions.';
  const topics = [...new Set(questions.map(item => item.focus))].map(focus => {
    const indices = questions.flatMap((item, index) => item.focus === focus ? [index] : []);
    const right = indices.filter(index => checked[index]).length;
    const attempted = indices.some(index => answers[index]?.trim());
    return { focus, right, total: indices.length, feedback: !attempted ? 'Unassessed' : right / indices.length >= 0.7 ? 'Strength' : guidance[focus] };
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
      write(`IELTS Academic · ${labels[skill]} · Test ${form + 1}`);
      write(summary);
      write(`Practice band reference: ${band}`);
      write(note);
      for (const topic of topics) write(`${topic.focus} (${topic.right}/${topic.total}) · ${topic.feedback}`);
      questions.forEach((item, position) => {
        if (position === 0 || item.section !== questions[position - 1].section) write(parts[item.section].source);
        y += 3;
        write(`${position + 1}. ${item.prompt}`);
        write(`Your answer: ${answers[position]?.trim() || 'Unanswered'}`);
        write(`Correct answer: ${item.answer}`);
        write(item.explanation);
      });
      pdf.save(`ielts-academic-${skill}-${form + 1}.pdf`);
      setPdfStatus('idle');
    } catch {
      setPdfStatus('error');
    }
  }

  if (deadline === null) return <>
    <p>40 questions · {minutes} minutes. {listening ? 'There are four parts. Each recording plays once, and you enter answers directly on screen.' : 'There are three passages. You can review and change answers before time expires.'}</p>
    <button onClick={() => setDeadline(Date.now() + minutes * 60_000)}>Start test</button>
  </>;

  if (finished) return <>
    <h4>Practice results</h4>
    {finished === 'expired' && <p role="status">Time is up.</p>}
    <p><strong>{summary}</strong></p>
    <p><strong>Practice band reference · {band}</strong></p>
    <p>{note} <a className="tef-source" href={scoringGuide} target="_blank" rel="noreferrer">IELTS scoring guide</a></p>
    <h4>Strengths and areas to improve</h4>
    <ul>{topics.map(topic => <li key={topic.focus}><strong>{topic.focus} ({topic.right}/{topic.total}).</strong> {topic.feedback}</li>)}</ul>
    <h4>Corrections</h4>
    <button disabled={pdfStatus === 'busy'} onClick={download}>Download corrections as PDF</button>
    {pdfStatus === 'error' && <p role="alert">The PDF could not be downloaded. Try again.</p>}
    {questions.map((item, position) => <article className="tef-correction" key={position}>
      {(position === 0 || item.section !== questions[position - 1].section) && <details>
        <summary>{listening ? 'Transcript' : 'Passage'} {item.section + 1} · {parts[item.section].title}</summary>
        <p className="delf-document">{parts[item.section].source}</p>
      </details>}
      <p><strong>{position + 1}. {item.prompt}</strong></p>
      <p>Your answer: {answers[position]?.trim() || 'Unanswered'}</p>
      <p>Correct answer: {item.answer}</p>
      <p>{item.explanation}</p>
    </article>)}
  </>;

  return <>
    <div className="tef-actions">
      <strong role="timer" aria-label="Time remaining">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</strong>
      <button className="end-test" onClick={() => finish(Date.now() >= deadline ? 'expired' : 'manual')}>End test</button>
    </div>
    <p>Question {index + 1} / {questions.length} · {listening ? 'Part' : 'Passage'} {question.section + 1} · {part.title}</p>
    {listening ? <>
      <button className="secondary" disabled={played[question.section]} onClick={play}>{played[question.section] ? 'Recording already started' : 'Play recording'}</button>
      {audioError && <p role="alert">Audio is unavailable. Check that an English voice is enabled on this device.</p>}
    </> : <blockquote className="delf-document">{part.source}</blockquote>}
    {question.choices ? <fieldset key={index}>
      <legend>{question.prompt}</legend>
      {question.choices.map(choice => <label key={choice} className="tef-choice"><input type="radio" name="ielts-choice" checked={answers[index] === choice} onChange={() => answer(choice)} />{choice}</label>)}
    </fieldset> : <label>{question.prompt}<input value={answers[index] ?? ''} onChange={event => answer(event.target.value)} autoComplete="off" /></label>}
    <div className="tef-actions">
      <button className="secondary" disabled={index === 0} onClick={() => move(index - 1)}>Previous</button>
      <button className="secondary" disabled={index === questions.length - 1} onClick={() => move(index + 1)}>Next</button>
    </div>
  </>;
}
