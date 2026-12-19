'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { focusAreas, formCount, formats, getDocuments, levels, officialUrl, skillNames, type Comprehension, type Level, type Skill } from './bank';
import DelfTasks from './tasks';

const skillList: Skill[] = ['listening', 'reading', 'speaking', 'writing'];
const advice = [
  'Identifiez qui parle ou écrit, à qui et dans quel but.',
  'Repérez les lieux, les horaires et les détails qui distinguent les propositions.',
  'Cherchez les marqueurs de cause, de changement et d’opposition.',
  'Distinguez les faits de la conclusion et vérifiez chaque réponse dans le document.',
];

type Scores = Partial<Record<Skill, number>>;

export default function DelfPractice() {
  const [level, setLevel] = useState<Level | null>(null);
  const [screen, setScreen] = useState<{ skill: Skill; form: number } | null>(null);
  const [scores, setScores] = useState<Partial<Record<Level, Scores>>>({});
  const current = level ? scores[level] ?? {} : {};

  const record = useCallback((skill: Skill, score: number | undefined) => {
    if (!level) return;
    setScores(previous => ({ ...previous, [level]: { ...previous[level], [skill]: score } }));
  }, [level]);

  const complete = skillList.every(skill => current[skill] !== undefined);
  const total = skillList.reduce((sum, skill) => sum + (current[skill] ?? 0), 0);
  const pass = total >= 50 && skillList.every(skill => (current[skill] ?? 0) >= 5);

  return <div className="tef delf" lang="fr">
    <h3>DELF tout public{level && ` · ${level}`}</h3>
    {!level ? <>
      <p>Choisissez le niveau du diplôme que vous préparez.</p>
      <div className="tef-actions">{levels.map(item => <button key={item} onClick={() => setLevel(item)}>{item}</button>)}</div>
    </> : screen ? <>
      <button className="secondary" onClick={() => setScreen(null)}>Épreuves du DELF {level}</button>
      <h4>{skillNames[screen.skill]}{(screen.skill === 'listening' || screen.skill === 'reading') && ` · Test ${screen.form + 1}`}</h4>
      {screen.skill === 'listening' || screen.skill === 'reading'
        ? <DelfQuiz key={`${level}-${screen.skill}-${screen.form}`} level={level} skill={screen.skill} form={screen.form} record={record} />
        : <DelfTasks key={screen.skill} level={level} speaking={screen.skill === 'speaking'} />}
    </> : <>
      <button className="secondary" onClick={() => setLevel(null)}>Tous les niveaux</button>
      <div className="tef-grid">
        {skillList.map(skill => <section key={skill} aria-label={skillNames[skill]}>
          <h4>{skillNames[skill]}</h4>
          {skill === 'listening' || skill === 'reading' ? <>
            <p>40 questions par test · {formats[level][skill]} min</p>
            <div className="tef-actions">{Array.from({ length: formCount }, (_, form) => (
              <button key={form} onClick={() => setScreen({ skill, form })}>Test {form + 1}</button>
            ))}</div>
          </> : <>
            <p>Deux séries de 20 sujets</p>
            <button onClick={() => setScreen({ skill, form: 0 })}>Pratiquer {skill === 'speaking' ? 'à l’oral' : 'à l’écrit'}</button>
          </>}
        </section>)}
      </div>
      <section className="delf-scores" aria-label="Bilan des quatre épreuves">
        <h4>Bilan d’entraînement · {level}</h4>
        <p>Le DELF évalue un niveau choisi. Pour réussir, il faut obtenir au moins 50/100 et 5/25 à chacune des quatre épreuves.</p>
        <p>Les compréhensions affichent la dernière note de cette session. Après évaluation par votre enseignant, vous pouvez saisir vos notes de production.</p>
        {(['listening', 'reading'] as const).map(skill => <p key={skill}>{skillNames[skill]} : {current[skill] === undefined ? 'À passer' : `${current[skill]} / 25`}</p>)}
        {(['speaking', 'writing'] as const).map(skill => <div key={skill} className="delf-grade-input">
          <label>{skillNames[skill]} · note sur 25
            <input type="number" min={0} max={25} step={0.5} value={current[skill] ?? ''} onChange={event => {
              const { value, valueAsNumber } = event.target;
              if (value === '') record(skill, undefined);
              else if (Number.isFinite(valueAsNumber) && valueAsNumber >= 0 && valueAsNumber <= 25) record(skill, valueAsNumber);
            }} />
          </label>
          <a className="tef-source" href={`https://www.france-education-international.fr/document/grille-${skill === 'speaking' ? 'po' : 'pe'}-${level.toLowerCase()}`} target="_blank" rel="noreferrer">Grille officielle · {skillNames[skill]}</a>
        </div>)}
        <p role="status">{complete
          ? `${Number(total.toFixed(3))} / 100 · ${pass ? `Seuils du niveau ${level} atteints en entraînement` : 'Seuils de réussite non atteints'}.`
          : 'Complétez les quatre notes pour voir le résultat global.'}</p>
      </section>
      <a className="tef-source" href={`${officialUrl}/niveau-${level.toLowerCase()}/exemples-sujets`} target="_blank" rel="noreferrer">Format officiel, exemples et grilles DELF {level}</a>
    </>}
  </div>;
}

function DelfQuiz({ level, skill, form, record }: {
  level: Level; skill: Comprehension; form: number; record: (skill: Comprehension, score: number) => void;
}) {
  const documents = useMemo(() => getDocuments(level, skill, form), [level, skill, form]);
  const items = useMemo(() => documents.flatMap((document, group) => document.questions.map(item => ({ ...item, group }))), [documents]);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [finished, finish] = useState<'manual' | 'expired' | null>(null);
  const [remaining, setRemaining] = useState(formats[level][skill] * 60);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [index, setIndex] = useState(0);
  const [plays, setPlays] = useState<Record<number, number>>({});
  const [audioError, setAudioError] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<'idle' | 'busy' | 'error'>('idle');
  const item = items[index];
  const source = documents[item.group].source;
  const listening = skill === 'listening';
  const active = deadline !== null && finished === null;
  const correct = items.filter((question, position) => question.correct === answers[position]).length;
  const score = correct * 25 / items.length;
  const unanswered = items.length - Object.keys(answers).length;
  const summary = `${score} / 25 · ${correct} bonnes réponses sur ${items.length} · ${unanswered} sans réponse`;

  useEffect(() => {
    if (!active || deadline === null) return;
    const timer = window.setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(seconds);
      if (!seconds) finish('expired');
    }, 200);
    return () => window.clearInterval(timer);
  }, [active, deadline]);

  useEffect(() => {
    if (active && listening) return () => window.speechSynthesis?.cancel();
  }, [active, listening, item.group]);

  useEffect(() => {
    if (finished) record(skill, score);
  }, [finished, record, score, skill]);

  function play() {
    const speech = window.speechSynthesis;
    const voice = speech?.getVoices().find(candidate => candidate.lang.toLowerCase().startsWith('fr'));
    if (!speech || typeof SpeechSynthesisUtterance === 'undefined' || (!voice && speech.getVoices().length)) {
      setAudioError(true);
      return;
    }
    setAudioError(false);
    speech.cancel();
    const clip = new SpeechSynthesisUtterance(source);
    clip.lang = voice?.lang ?? 'fr-FR';
    if (voice) clip.voice = voice;
    clip.onerror = event => {
      if (event.error !== 'canceled' && event.error !== 'interrupted') setAudioError(true);
    };
    setPlays(previous => ({ ...previous, [item.group]: (previous[item.group] ?? 0) + 1 }));
    speech.speak(clip);
  }

  const topics = focusAreas[level].map((title, area) => {
    const matched = items.map((question, position) => ({ question, position })).filter(({ question }) => question.skill === area);
    return { title, total: matched.length, correct: matched.filter(({ question, position }) => question.correct === answers[position]).length, advice: advice[area] };
  });

  async function download() {
    setPdfStatus('busy');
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
      write(`DELF ${level} · ${skillNames[skill]} · Test ${form + 1}`);
      write(summary);
      topics.forEach(topic => write(`${topic.title} : ${topic.correct}/${topic.total}. ${topic.correct / topic.total < 0.7 ? topic.advice : 'Point fort.'}`));
      items.forEach((question, position) => {
        if (position % 4 === 0) write(documents[question.group].source);
        write(`${position + 1}. ${question.prompt}`);
        write(`Votre réponse : ${question.choices[answers[position]] ?? 'Sans réponse'}`);
        write(`Bonne réponse : ${question.choices[question.correct]}`);
      });
      pdf.save(`delf-${level.toLowerCase()}-${skill}-${form + 1}.pdf`);
      setPdfStatus('idle');
    } catch {
      setPdfStatus('error');
    }
  }

  if (deadline === null) return <>
    <p>40 questions d’entraînement · {formats[level][skill]} minutes. Le test reprend les compétences du DELF {level} avec un nombre de questions adapté à l’académie.</p>
    {listening && <p>Chaque extrait peut être écouté deux fois.</p>}
    <button onClick={() => setDeadline(Date.now() + formats[level][skill] * 60_000)}>Commencer le test</button>
  </>;

  if (finished) return <>
    <h4>Résultats · DELF {level}</h4>
    {finished === 'expired' && <p role="status">Temps écoulé.</p>}
    <p><strong>{summary}</strong></p>
    <p>{score >= 5 ? 'Seuil minimal de 5/25 atteint pour cette épreuve.' : 'Seuil minimal de 5/25 non atteint pour cette épreuve.'} Le bilan des quatre épreuves indique si les seuils du niveau choisi sont atteints.</p>
    <p>Note d’entraînement : les 40 réponses de cette série ont le même poids et sont ramenées sur 25.</p>
    {(['Points forts', 'Compétences à travailler'] as const).map((heading, group) => {
      const shown = topics.filter(topic => (topic.correct / topic.total >= 0.7) === (group === 0));
      return <section key={heading}><h4>{heading}</h4>
        {shown.length ? <ul>{shown.map(topic => <li key={topic.title}>{topic.title} ({topic.correct}/{topic.total}){group === 1 && `. ${topic.advice}`}</li>)}</ul> : <p>Aucun pour cet essai.</p>}
      </section>;
    })}
    <h4>Correction</h4>
    <button disabled={pdfStatus === 'busy'} onClick={download}>Télécharger la correction en PDF</button>
    {pdfStatus === 'error' && <p role="alert">Le PDF est indisponible. Veuillez réessayer.</p>}
    {items.map((question, position) => <article className="tef-correction" key={position}>
      {position % 4 === 0 && <details><summary>{listening ? 'Transcription' : 'Document'} {question.group + 1}</summary><p className="delf-document">{documents[question.group].source}</p></details>}
      <p><strong>{position + 1}. {question.prompt}</strong></p>
      <p>Votre réponse : {question.choices[answers[position]] ?? 'Sans réponse'}</p>
      <p>Bonne réponse : {question.choices[question.correct]}</p>
    </article>)}
  </>;

  return <>
    <div className="tef-actions">
      <strong role="timer" aria-label="Temps restant">{Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}</strong>
      <button className="end-test" onClick={() => finish(Date.now() >= deadline ? 'expired' : 'manual')}>Terminer le test</button>
    </div>
    <p>Question {index + 1} / {items.length} · {items.length - unanswered} réponses</p>
    {listening ? <>
      <button className="secondary" disabled={(plays[item.group] ?? 0) >= 2} onClick={play}>Écouter l’extrait {item.group + 1} ({plays[item.group] ?? 0}/2)</button>
      {audioError && <p role="alert">Audio indisponible. Vérifiez qu’une voix française est activée sur votre appareil.</p>}
    </> : <blockquote className="delf-document">{source}</blockquote>}
    <fieldset key={index}>
      <legend>{item.prompt}</legend>
      {item.choices.map((choice, position) => <label className="tef-choice" key={position}>
        <input type="radio" name="delf-answer" checked={answers[index] === position} onChange={() => {
          if (Date.now() >= deadline) finish('expired');
          else setAnswers(previous => ({ ...previous, [index]: position }));
        }} />
        {choice}
      </label>)}
    </fieldset>
    <div className="tef-actions">
      <button className="secondary" disabled={index === 0} onClick={() => { setAudioError(false); setIndex(index - 1); }}>Précédente</button>
      <button className="secondary" disabled={index === items.length - 1} onClick={() => { setAudioError(false); setIndex(index + 1); }}>Suivante</button>
    </div>
  </>;
}
