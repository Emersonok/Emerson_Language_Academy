'use client';

import { useEffect, useMemo, useState } from 'react';
import { bands, comprehension, formCount, getQuestions, officialUrl, type Comprehension } from './bank';
import TcfProduction from './production';

type Section = Comprehension | 'speaking' | 'writing';
const names = { listening: comprehension.listening.title, reading: comprehension.reading.title, speaking: 'Expression orale', writing: 'Expression écrite' };
const advice = [
  'Identifiez la situation, le lieu et les personnes avant de chercher des détails.',
  'Comparez l’ancienne consigne et la nouvelle. Repérez les conditions obligatoires.',
  'Distinguez le problème, la décision et l’objectif poursuivi.',
  'Repérez les concessions et les indices qui signalent une réserve.',
  'Séparez les faits rapportés des conclusions que le locuteur en tire.',
  'Repérez les nuances et les conséquences que le document laisse entendre.',
];

export default function TcfPractice() {
  const [screen, setScreen] = useState<{ section: Section; form: number } | null>(null);
  return <div className="tef" lang="fr">
    <h3>TCF Canada</h3>
    {!screen ? <>
      <div className="tef-grid">
        {(['listening', 'reading'] as const).map(section => <section key={section} aria-label={names[section]}>
          <h4>{names[section]}</h4>
          <p>39 questions · {comprehension[section].minutes} minutes</p>
          <div className="tef-actions">{Array.from({ length: formCount }, (_, form) => (
            <button key={form} onClick={() => setScreen({ section, form })}>Test {form + 1}</button>
          ))}</div>
        </section>)}
        {(['speaking', 'writing'] as const).map(section => <section key={section}>
          <h4>{names[section]}</h4>
          <p>20 simulations de trois tâches · {section === 'speaking' ? '12' : '60'} minutes par simulation</p>
          <button onClick={() => setScreen({ section, form: 0 })}>Pratiquer {section === 'speaking' ? 'à l’oral' : 'à l’écrit'}</button>
        </section>)}
      </div>
      <a className="tef-source" href={officialUrl} target="_blank" rel="noreferrer">Format officiel du TCF Canada</a>
    </> : <>
      <button className="secondary" onClick={() => setScreen(null)}>Épreuves du TCF Canada</button>
      <h4>{names[screen.section]}{(screen.section === 'listening' || screen.section === 'reading') && ` · Test ${screen.form + 1}`}</h4>
      {screen.section === 'listening' || screen.section === 'reading'
        ? <Quiz key={`${screen.section}-${screen.form}`} section={screen.section} form={screen.form} />
        : <TcfProduction key={screen.section} speaking={screen.section === 'speaking'} />}
    </>}
  </div>;
}

function Quiz({ section, form }: { section: Comprehension; form: number }) {
  const questions = useMemo(() => getQuestions(section, form), [section, form]);
  const minutes = comprehension[section].minutes;
  const listening = section === 'listening';
  const [deadline, setDeadline] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(minutes * 60);
  const [finished, finish] = useState<'early' | 'expired' | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [played, setPlayed] = useState<Record<number, boolean>>({});
  const [heard, setHeard] = useState<Record<number, boolean>>({});
  const [audioError, setAudioError] = useState(false);
  const [pdfState, setPdfState] = useState<'idle' | 'loading' | 'error'>('idle');
  const question = questions[index];
  const active = deadline !== null && finished === null;

  useEffect(() => {
    if (!active || deadline === null) return;
    const interval = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(remaining);
      if (remaining === 0) finish('expired');
    }, 200);
    return () => window.clearInterval(interval);
  }, [active, deadline]);

  useEffect(() => {
    if (active && listening) return () => window.speechSynthesis?.cancel();
  }, [active, index, listening]);

  function play() {
    const speech = window.speechSynthesis;
    if (!speech || typeof SpeechSynthesisUtterance === 'undefined') {
      setAudioError(true);
      return;
    }
    const voices = speech.getVoices();
    const voice = voices.find(item => item.lang.toLowerCase() === 'fr-ca') ?? voices.find(item => item.lang.toLowerCase().startsWith('fr'));
    if (voices.length && !voice) {
      setAudioError(true);
      return;
    }
    const clip = new SpeechSynthesisUtterance(question.source);
    clip.lang = voice?.lang ?? 'fr-CA';
    if (voice) clip.voice = voice;
    clip.onend = () => setHeard(previous => ({ ...previous, [index]: true }));
    clip.onerror = event => {
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      setAudioError(true);
      setPlayed(previous => ({ ...previous, [index]: false }));
    };
    setAudioError(false);
    setPlayed(previous => ({ ...previous, [index]: true }));
    speech.speak(clip);
  }

  function move(next: number) {
    setAudioError(false);
    setIndex(next);
  }

  const correct = questions.filter((item, position) => item.correct === answers[position]).length;
  const unanswered = questions.length - Object.keys(answers).length;
  const rowSummary = `${correct} / ${questions.length} bonnes réponses · ${questions.length - correct - unanswered} erreurs · ${unanswered} sans réponse`;
  const results = bands.map((band, position) => {
    const indices = questions.map((item, order) => ({ item, order })).filter(({ item }) => item.band === position);
    const right = indices.filter(({ item, order }) => item.correct === answers[order]).length;
    const attempted = indices.some(({ order }) => answers[order] !== undefined);
    return { band, correct: right, total: indices.length, topic: indices[0].item.topic, advice: advice[position], attempted };
  });
  const firstMiss = results.findIndex(result => result.correct / result.total < 0.7);
  const estimate = (firstMiss < 0 ? bands.at(-1) : bands[firstMiss - 1]) ?? 'Seuil A1 non atteint';
  const strengths = results.filter(item => item.correct / item.total >= 0.7);
  const improvement = results.filter(item => item.attempted && item.correct / item.total < 0.7);
  const untested = results.filter(item => !item.attempted);
  const note = 'Repère de l’académie : au moins 70 % de réponses correctes par palier consécutif à partir de A1. Les scores officiels du TCF et les équivalences NCLC sont établis à partir d’une passation officielle.';

  async function download() {
    setPdfState('loading');
    try {
      const { jsPDF } = await import('jspdf');
      const pdf = new jsPDF();
      let y = 18;
      function write(text: string) {
        for (const line of pdf.splitTextToSize(text, 174)) {
          if (y > 280) { pdf.addPage(); y = 18; }
          pdf.text(line, 18, y);
          y += 6;
        }
      }
      write(`TCF Canada · ${names[section]} · Test ${form + 1}`);
      write(rowSummary);
      write(`Niveau CECRL estimé : ${estimate}`);
      write(note);
      for (const item of results) write(`${item.topic} (${item.correct}/${item.total}) · ${!item.attempted ? 'Non évalué' : item.correct / item.total >= 0.7 ? 'Point fort' : item.advice}`);
      questions.forEach((item, position) => {
        y += 3;
        write(`${position + 1}. ${item.prompt}`);
        write(item.source);
        write(`Votre réponse : ${item.choices[answers[position]] ?? 'Sans réponse'}`);
        write(`Bonne réponse : ${item.choices[item.correct]}`);
      });
      pdf.save(`tcf-canada-${listening ? 'oral' : 'ecrit'}-${form + 1}.pdf`);
      setPdfState('idle');
    } catch {
      setPdfState('error');
    }
  }

  if (deadline === null) return <>
    <p>{questions.length} questions · {minutes} minutes. Les questions vont des situations courantes aux documents complexes.</p>
    {listening && <p>Chaque extrait peut être écouté une seule fois. La question apparaît après l’écoute et la transcription dans la correction.</p>}
    <button onClick={() => setDeadline(Date.now() + minutes * 60_000)}>Commencer le test</button>
  </>;

  if (finished !== null) return <>
    <h4>Résultats · {names[section]}</h4>
    {finished === 'expired' && <p role="status">Temps écoulé.</p>}
    <p><strong>{rowSummary}</strong></p>
    <p><strong>Niveau CECRL estimé · {estimate}</strong></p>
    <p>{note}</p>
    <h4>Points forts</h4>
    {strengths.length ? <ul>{strengths.map(item => <li key={item.band}>{item.topic} ({item.correct}/{item.total})</li>)}</ul> : <p>Aucun point fort confirmé.</p>}
    <h4>Compétences à travailler</h4>
    {improvement.length ? <ul>{improvement.map(item => <li key={item.band}><strong>{item.topic} ({item.correct}/{item.total}).</strong> {item.advice}</li>)}</ul> : <p>Aucune compétence évaluée à retravailler.</p>}
    {!!untested.length && <p>Compétences non évaluées : {untested.map(item => item.topic).join(', ')}.</p>}
    <h4>Correction</h4>
    <button disabled={pdfState === 'loading'} onClick={download}>Télécharger la correction en PDF</button>
    {pdfState === 'error' && <p role="alert">Le PDF est indisponible. Réessayez.</p>}
    {questions.map((item, position) => <article className="tef-correction" key={position}>
      <p><strong>{position + 1}. {item.prompt}</strong></p>
      <details><summary>{listening ? 'Transcription' : 'Document'}</summary><p>{item.source}</p></details>
      <p>Votre réponse : {item.choices[answers[position]] ?? 'Sans réponse'}</p>
      <p>Bonne réponse : {item.choices[item.correct]}</p>
    </article>)}
  </>;

  return <>
    <div className="tef-actions">
      <strong role="timer" aria-label="Temps restant">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</strong>
      <button className="end-test" onClick={() => finish(Date.now() >= deadline ? 'expired' : 'early')}>Terminer le test</button>
    </div>
    <p>Question {index + 1} / {questions.length} · {questions.length - unanswered} réponses</p>
    {listening ? <>
      <button className="secondary" disabled={played[index]} onClick={play}>{played[index] ? 'Extrait déjà lancé' : 'Écouter l’extrait'}</button>
      {audioError && <p role="alert">Audio indisponible. Vérifiez qu’une voix française est activée sur votre appareil.</p>}
    </> : <blockquote>{question.source}</blockquote>}
    {(!listening || heard[index]) && <fieldset key={index}>
      <legend>{question.prompt}</legend>
      {question.choices.map((choice, position) => <label className="tef-choice" key={position}>
        <input type="radio" name="tcf-answer" checked={answers[index] === position} onChange={() => {
          if (Date.now() >= deadline) finish('expired');
          else setAnswers(previous => ({ ...previous, [index]: position }));
        }} />
        {choice}
      </label>)}
    </fieldset>}
    <div className="tef-actions">
      {!listening && <button className="secondary" disabled={index === 0} onClick={() => move(index - 1)}>Précédente</button>}
      <button className="secondary" disabled={index === questions.length - 1} onClick={() => move(index + 1)}>Suivante</button>
    </div>
  </>;
}
