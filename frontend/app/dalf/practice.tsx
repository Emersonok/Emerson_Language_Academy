'use client';

import { useEffect, useMemo, useState } from 'react';
import { comprehension, formCount, getComprehension, official, topicNames, type Comprehension, type Level } from './bank';
import DalfProduction from './production';

type Skill = Comprehension | 'oral' | 'written';
const names = {
  C1: { listening: comprehension.listening.title, reading: comprehension.reading.title, oral: 'Production orale', written: 'Production écrite' },
  C2: { oral: 'Compréhension et production orales', written: 'Compréhension et production des écrits' },
};
const advice = [
  'Distinguez le sujet du document de la thèse défendue.',
  'Repérez les exemples, les données et le rôle de chaque argument.',
  'Relevez les concessions et reformulez les conclusions implicites.',
  'Justifiez votre réponse avec un élément précis du document et reformulez-le.',
];

export default function DalfPractice() {
  const [level, setLevel] = useState<Level | null>(null);
  const [screen, setScreen] = useState<{ skill: Skill; form: number } | null>(null);
  const [scores, setScores] = useState<Partial<Record<Level, Partial<Record<Skill, number>>>>>({});
  const current = level ? scores[level] ?? {} : {};
  const skills: Skill[] = level === 'C2' ? ['oral', 'written'] : ['listening', 'reading', 'oral', 'written'];
  const max = level === 'C2' ? 50 : 25;
  const minimum = max / 5;
  const completed = skills.every(skill => current[skill] !== undefined);
  const total = skills.reduce((sum, skill) => sum + (current[skill] ?? 0), 0);
  const passed = total >= 50 && skills.every(skill => (current[skill] ?? 0) >= minimum);
  const label = (skill: Skill) => level === 'C2' && (skill === 'oral' || skill === 'written') ? names.C2[skill] : names.C1[skill];

  function save(skill: Skill, score: number | undefined) {
    if (!level) return;
    setScores(previous => ({ ...previous, [level]: { ...previous[level], [skill]: score } }));
  }

  return <div className="tef" lang="fr">
    <h3>DALF{level && ` · ${level}`}</h3>
    {!level ? <>
      <p>Choisissez le niveau du diplôme que vous préparez.</p>
      <div className="tef-actions">{(['C1', 'C2'] as const).map(value => <button key={value} onClick={() => setLevel(value)}>{value}</button>)}</div>
    </> : screen ? <>
      <button className="secondary" onClick={() => setScreen(null)}>Épreuves du DALF {level}</button>
      <h4>{label(screen.skill)}{(screen.skill === 'listening' || screen.skill === 'reading') && ` · Test ${screen.form + 1}`}</h4>
      {screen.skill === 'listening' || screen.skill === 'reading'
        ? <DalfComprehension key={`${screen.skill}-${screen.form}`} section={screen.skill} form={screen.form} record={score => save(screen.skill, score)} />
        : <DalfProduction key={`${level}-${screen.skill}`} level={level} oral={screen.skill === 'oral'} />}
    </> : <>
      <button className="secondary" onClick={() => setLevel(null)}>Tous les niveaux</button>
      <div className="tef-grid">{skills.map(skill => <section key={skill} aria-label={label(skill)}>
        <h4>{label(skill)}</h4>
        {skill === 'listening' || skill === 'reading' ? <>
          <p>40 questions par test · {comprehension[skill].minutes} min</p>
          <div className="tef-actions">{Array.from({ length: formCount }, (_, form) => <button key={form} onClick={() => setScreen({ skill, form })}>Test {form + 1}</button>)}</div>
        </> : <>
          <p>40 sujets · {skill === 'oral' ? 'dossier et entraînement oral' : 'dossier et rédaction'}</p>
          <button onClick={() => setScreen({ skill, form: 0 })}>Pratiquer {skill === 'oral' ? 'à l’oral' : 'à l’écrit'}</button>
        </>}
      </section>)}</div>
      <section className="delf-scores" aria-label="Bilan d’entraînement">
        <h4>Bilan d’entraînement</h4>
        <p>Seuils de réussite au DALF {level} : 50/100 au total et au moins {minimum}/{max} par épreuve.</p>
        {level === 'C1' && (['listening', 'reading'] as const).map(skill => <p key={skill}>{label(skill)} : {current[skill] === undefined ? 'À passer' : `${current[skill]} / 25`}</p>)}
        <p>Saisissez les notes attribuées par votre enseignant après évaluation des productions.</p>
        {(['oral', 'written'] as const).map(skill => <div className="delf-grade-input" key={skill}>
          <label>{label(skill)} · note sur {max}
            <input type="number" min={0} max={max} step={0.5} value={current[skill] ?? ''} onChange={event => {
              const { value, valueAsNumber } = event.target;
              if (value === '') save(skill, undefined);
              else if (Number.isFinite(valueAsNumber) && valueAsNumber >= 0 && valueAsNumber <= max) save(skill, valueAsNumber);
            }} />
          </label>
          <a className="tef-source" href={`https://www.france-education-international.fr/document/grille-${level === 'C2' ? skill === 'oral' ? 'copo' : 'cepe' : skill === 'oral' ? 'po' : 'pe'}-${level.toLowerCase()}`} target="_blank" rel="noreferrer">Grille officielle · {label(skill)}</a>
        </div>)}
        <p role="status">{completed ? `${Number(total.toFixed(3))} / 100 · ${passed ? `Seuils du niveau ${level} atteints en entraînement` : 'Seuils de réussite non atteints'}.` : 'Ajoutez toutes les notes pour voir le résultat global.'}</p>
      </section>
      <a className="tef-source" href={official[level]} target="_blank" rel="noreferrer">Format officiel du DALF {level}</a>
    </>}
  </div>;
}

function DalfComprehension({ section, form, record }: { section: Comprehension; form: number; record: (score: number) => void }) {
  const { documents, questions } = useMemo(() => getComprehension(section, form), [section, form]);
  const listening = section === 'listening';
  const minutes = comprehension[section].minutes;
  const [deadline, setDeadline] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(minutes * 60);
  const [finished, finish] = useState<'manual' | 'expired' | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [review, setReview] = useState<Record<number, boolean>>({});
  const [plays, setPlays] = useState<Record<number, number>>({});
  const [audioError, setAudioError] = useState(false);
  const [saved, setSaved] = useState(false);
  const [pdf, setPdf] = useState<'idle' | 'busy' | 'error'>('idle');
  const item = questions[index];
  const active = deadline !== null && finished === null;

  useEffect(() => {
    if (!active || deadline === null) return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(left);
      if (left === 0) finish('expired');
    }, 250);
    return () => window.clearInterval(timer);
  }, [active, deadline]);

  useEffect(() => {
    if (active && listening) return () => window.speechSynthesis?.cancel();
  }, [active, item.source, listening]);

  function play() {
    const speech = window.speechSynthesis;
    const voice = speech?.getVoices().find(candidate => candidate.lang.toLowerCase().startsWith('fr'));
    if (!speech || typeof SpeechSynthesisUtterance === 'undefined' || (!voice && speech.getVoices().length)) {
      setAudioError(true);
      return;
    }
    speech.cancel();
    const clip = new SpeechSynthesisUtterance(documents[item.source]);
    clip.lang = voice?.lang ?? 'fr-FR';
    if (voice) clip.voice = voice;
    clip.onerror = event => {
      if (event.error === 'canceled' || event.error === 'interrupted') return;
      setAudioError(true);
      setPlays(previous => ({ ...previous, [item.source]: Math.max(0, (previous[item.source] ?? 1) - 1) }));
    };
    setAudioError(false);
    setPlays(previous => ({ ...previous, [item.source]: (previous[item.source] ?? 0) + 1 }));
    speech.speak(clip);
  }

  function answer(value: string) {
    if (deadline === null) return;
    if (Date.now() >= deadline) finish('expired');
    else setAnswers(previous => ({ ...previous, [index]: value }));
  }

  function move(next: number) {
    setAudioError(false);
    setIndex(next);
  }

  const graded = questions.map((question, position) => {
    const given = answers[position]?.trim();
    if (!given) return false;
    return question.choices ? given === question.answer : review[position];
  });
  const pending = graded.filter(value => value === undefined).length;
  const right = graded.filter(Boolean).length;
  const score = right * 25 / questions.length;
  const summary = `${right} / ${questions.length} points · ${score} / 25${pending ? ` · ${pending} réponse(s) à valider` : ''}`;
  const topics = topicNames.map((title, topic) => {
    const positions = questions.map((question, index) => ({ question, index })).filter(entry => entry.question.topic === topic);
    return {
      title,
      total: positions.length,
      right: positions.filter(entry => graded[entry.index] === true).length,
      pending: positions.filter(entry => graded[entry.index] === undefined).length,
      advice: advice[topic],
    };
  });

  async function download() {
    setPdf('busy');
    try {
      const { jsPDF } = await import('jspdf');
      const output = new jsPDF();
      let y = 18;
      function write(value: string) {
        for (const line of output.splitTextToSize(value, 174)) {
          if (y > 280) { output.addPage(); y = 18; }
          output.text(line, 18, y);
          y += 6;
        }
      }
      write(`DALF C1 · ${comprehension[section].title} · Test ${form + 1}`);
      write(summary);
      topics.forEach(topic => write(`${topic.title} : ${topic.right}/${topic.total}. ${topic.pending ? 'À valider.' : topic.right / topic.total >= 0.7 ? 'Point fort.' : topic.advice}`));
      questions.forEach((question, position) => {
        y += 3;
        if (position % 4 === 0) write(documents[question.source]);
        write(`${position + 1}. ${question.prompt}`);
        write(`Votre réponse : ${answers[position]?.trim() || 'Sans réponse'}`);
        write(`Réponse de référence : ${question.answer}`);
        write(question.explanation);
      });
      output.save(`dalf-c1-${section}-${form + 1}.pdf`);
      setPdf('idle');
    } catch {
      setPdf('error');
    }
  }

  if (deadline === null) return <>
    <p>40 questions en {minutes} minutes. Cette série d’entraînement combine choix multiples et réponses ouvertes avec une correction guidée.</p>
    {listening && <p>Vous pouvez écouter chaque extrait deux fois dans cette série.</p>}
    <button onClick={() => setDeadline(Date.now() + minutes * 60_000)}>Commencer le test</button>
  </>;

  if (finished !== null) return <>
    <h4>Résultats · DALF C1</h4>
    {finished === 'expired' && <p role="status">Temps écoulé.</p>}
    <p><strong>{summary}</strong></p>
    <p>Les réponses ont le même poids et la note est ramenée sur 25. Comparez vos réponses ouvertes aux réponses de référence avant d’enregistrer cette note au bilan C1.</p>
    <div className="tef-actions">
      <button disabled={pending > 0 || saved} onClick={() => { record(score); setSaved(true); }}>{saved ? 'Note ajoutée au bilan' : 'Ajouter la note au bilan'}</button>
      <button disabled={pdf === 'busy'} onClick={download}>Télécharger la correction en PDF</button>
    </div>
    {pdf === 'error' && <p role="alert">Le PDF est indisponible. Veuillez réessayer.</p>}
    <h4>Points forts et compétences à travailler</h4>
    <ul>{topics.map(topic => <li key={topic.title}><strong>{topic.title} ({topic.right}/{topic.total}).</strong> {topic.pending ? 'À valider après correction.' : topic.right / topic.total >= 0.7 ? 'Point fort.' : topic.advice}</li>)}</ul>
    <h4>Correction</h4>
    {questions.map((question, position) => <article className="tef-correction" key={position}>
      {position % 4 === 0 && <details><summary>{listening ? 'Transcription' : 'Document'} {question.source + 1}</summary><p className="delf-document">{documents[question.source]}</p></details>}
      <p><strong>{position + 1}. {question.prompt}</strong></p>
      <p>Votre réponse : {answers[position]?.trim() || 'Sans réponse'}</p>
      <p>Réponse de référence : {question.answer}</p>
      <p>{question.explanation}</p>
      {!question.choices && answers[position]?.trim() && <div className="tef-actions" aria-label={`Évaluer la réponse ${position + 1}`}>
        {[true, false].map(mark => <button key={String(mark)} className="secondary" aria-pressed={review[position] === mark} onClick={() => { setReview(previous => ({ ...previous, [position]: mark })); setSaved(false); }}>{mark ? 'Idée essentielle présente' : 'Réponse incomplète ou incorrecte'}</button>)}
      </div>}
    </article>)}
  </>;

  return <>
    <div className="tef-actions">
      <strong role="timer" aria-label="Temps restant">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</strong>
      <button className="end-test" onClick={() => finish(Date.now() >= deadline ? 'expired' : 'manual')}>Terminer le test</button>
    </div>
    <p>Question {index + 1} / {questions.length}</p>
    {listening ? <>
      <button className="secondary" disabled={(plays[item.source] ?? 0) >= 2} onClick={play}>Écouter l’extrait {item.source + 1} ({plays[item.source] ?? 0}/2)</button>
      {audioError && <p role="alert">Audio indisponible. Vérifiez la voix française de votre appareil.</p>}
    </> : <blockquote className="delf-document">{documents[item.source]}</blockquote>}
    {item.choices ? <fieldset key={index}>
      <legend>{item.prompt}</legend>
      {item.choices.map(choice => <label className="tef-choice" key={choice}><input type="radio" name="dalf-answer" checked={answers[index] === choice} onChange={() => answer(choice)} />{choice}</label>)}
    </fieldset> : <>
      <label htmlFor="dalf-short-answer">{item.prompt}</label>
      <textarea id="dalf-short-answer" rows={3} value={answers[index] ?? ''} onChange={event => answer(event.target.value)} />
    </>}
    <div className="tef-actions">
      <button className="secondary" disabled={index === 0} onClick={() => move(index - 1)}>Précédente</button>
      <button className="secondary" disabled={index === questions.length - 1} onClick={() => move(index + 1)}>Suivante</button>
    </div>
  </>;
}
