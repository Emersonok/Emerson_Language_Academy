'use client';

import { useEffect, useMemo, useState } from 'react';
import { oralInformation, oralConviction, writtenStories, writtenOpinions } from './expression';
import { getTefQuestions, limits, listeningTestCount, type Comprehension } from './questions';

const comprehensionNames = { listening: 'Compréhension orale', reading: 'Compréhension écrite' };
const expressionNames = { speaking: 'Expression orale', writing: 'Expression écrite' };
type Expression = keyof typeof expressionNames;
type Section = 'A' | 'B';
type Screen = { type: 'quiz'; section: Comprehension; version: number } | { type: 'expression'; section: Expression };

export default function TefPractice() {
  const [screen, setScreen] = useState<Screen | null>(null);

  if (screen?.type === 'quiz') {
    return <ComprehensionTest section={screen.section} version={screen.version} back={() => setScreen(null)} />;
  }

  if (screen?.type === 'expression') {
    return <ExpressionPractice section={screen.section} back={() => setScreen(null)} />;
  }

  return (
    <div lang="fr" className="tef">
      <h3>TEF Canada</h3>
      <p>Choisissez une épreuve d’entraînement.</p>
      <div className="tef-grid">
        <section>
          <h4>{expressionNames.speaking}</h4>
          <p>Section A : obtenir des renseignements. Section B : convaincre. 20 sujets par section.</p>
          <button onClick={() => setScreen({ type: 'expression', section: 'speaking' })}>Pratiquer l’expression orale</button>
        </section>
        <section>
          <h4>{expressionNames.writing}</h4>
          <p>Section A : poursuivre un article. Section B : défendre un point de vue. 20 sujets par section.</p>
          <button onClick={() => setScreen({ type: 'expression', section: 'writing' })}>Pratiquer l’expression écrite</button>
        </section>
        <section>
          <h4>{comprehensionNames.listening}</h4>
          <p>40 questions en 40 minutes par test. Vous pouvez réécouter les extraits.</p>
          <div className="tef-actions">
            {Array.from({ length: listeningTestCount }, (_, version) => (
              <button key={version} onClick={() => setScreen({ type: 'quiz', section: 'listening', version })}>Test {version + 1}</button>
            ))}
          </div>
        </section>
        <section>
          <h4>{comprehensionNames.reading}</h4>
          <p>40 questions en 60 minutes.</p>
          <button onClick={() => setScreen({ type: 'quiz', section: 'reading', version: 0 })}>Ouvrir le test de lecture</button>
        </section>
      </div>
    </div>
  );
}

function ExpressionPractice({ section, back }: { section: Expression; back: () => void }) {
  const [part, setPart] = useState<Section>('A');
  const [selected, setSelected] = useState<number | null>(null);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const oral = section === 'speaking';
  const titles = oral
    ? (part === 'A' ? oralInformation : oralConviction).map(item => item[0])
    : part === 'A' ? writtenStories.map(item => item[0]) : writtenOpinions;
  const draftKey = `${part}-${selected}`;
  const draft = drafts[draftKey] ?? '';
  const selectedOral = selected === null || !oral ? null : (part === 'A' ? oralInformation : oralConviction)[selected];
  const guide = oral
    ? part === 'A' ? 'Présentez la raison de votre appel. Posez des questions précises et demandez des éclaircissements au besoin.'
      : 'Présentez l’annonce, avancez plusieurs arguments et répondez à l’objection de votre ami ou amie.'
    : part === 'A' ? 'Poursuivez cet article de presse en 80 mots minimum. Développez les événements et conservez le style journalistique.'
      : 'Écrivez au journal pour donner votre avis sur cette affirmation. Développez au moins trois arguments en 200 mots minimum.';

  return (
    <div lang="fr" className="tef">
      <button className="secondary" onClick={back}>Épreuves du TEF Canada</button>
      <h3>{expressionNames[section]}</h3>
      <div className="tef-actions" aria-label="Sections">
        {(['A', 'B'] as const).map(value => (
          <button key={value} aria-pressed={part === value} className={part === value ? '' : 'secondary'} onClick={() => { setPart(value); setSelected(null); }}>Section {value}</button>
        ))}
      </div>
      <p>{guide}</p>
      {selected === null ? (
        <ol className="tef-topics">
          {titles.map((title, index) => <li key={title}><button className="secondary" onClick={() => setSelected(index)}>{index + 1}. {title}</button></li>)}
        </ol>
      ) : (
        <>
          <button className="secondary" onClick={() => setSelected(null)}>Tous les sujets</button>
          <h4>Sujet {selected + 1} · {titles[selected]}</h4>
          {selectedOral ? (
            <>
              <blockquote>{selectedOral[1]}</blockquote>
              <p>{part === 'A' ? `Demandez des renseignements sur les points suivants : ${selectedOral[2]}.` : selectedOral[2]}</p>
              <p>Entraînez-vous à voix haute, seul ou avec un partenaire.</p>
            </>
          ) : (
            <>
              {part === 'A' && <blockquote>{writtenStories[selected][1]}</blockquote>}
              <label htmlFor="tef-draft">Votre texte</label>
              <textarea id="tef-draft" rows={10} value={draft} onChange={event => {
                const value = event.target.value;
                setDrafts(previous => ({ ...previous, [draftKey]: value }));
              }} />
              <p>{draft.trim() ? draft.trim().split(/\s+/).length : 0} mots · minimum conseillé : {part === 'A' ? 80 : 200}</p>
            </>
          )}
        </>
      )}
    </div>
  );
}

function ComprehensionTest({ section, version, back }: { section: Comprehension; version: number; back: () => void }) {
  const questions = useMemo(() => getTefQuestions(section, version), [section, version]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [deadline, setDeadline] = useState<number | null>(null);
  const [finish, setFinish] = useState<'manual' | 'expired' | null>(null);
  const [remaining, setRemaining] = useState(limits[section] * 60);
  const [index, setIndex] = useState(0);
  const [audioError, setAudioError] = useState(false);
  const [playing, setPlaying] = useState(false);
  const question = questions[index];
  const listening = section === 'listening';
  const active = deadline !== null && finish === null;
  const heading = `${comprehensionNames[section]} · Test ${version + 1}`;

  useEffect(() => {
    if (!active || deadline === null) return;
    const interval = window.setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) setFinish(previous => previous ?? 'expired');
    }, 250);
    return () => window.clearInterval(interval);
  }, [active, deadline]);

  useEffect(() => {
    if (!listening || !active) return;
    return () => window.speechSynthesis?.cancel();
  }, [active, listening, question.group]);

  function play() {
    const speech = window.speechSynthesis;
    if (!speech || typeof SpeechSynthesisUtterance === 'undefined') {
      setAudioError(true);
      return;
    }
    const voices = speech.getVoices();
    const voice = voices.find(item => item.lang === 'fr-CA') ?? voices.find(item => item.lang.toLowerCase().startsWith('fr'));
    if (voices.length > 0 && !voice) {
      setAudioError(true);
      return;
    }
    speech.cancel();
    const clip = new SpeechSynthesisUtterance(question.source);
    clip.lang = voice?.lang ?? 'fr-CA';
    if (voice) clip.voice = voice;
    clip.onend = () => setPlaying(false);
    clip.onerror = event => {
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      setPlaying(false);
      setAudioError(true);
    };
    setAudioError(false);
    setPlaying(true);
    speech.speak(clip);
  }

  function move(next: number) {
    if (questions[next].group !== question.group) {
      setPlaying(false);
      setAudioError(false);
    }
    setIndex(next);
  }

  if (deadline === null) return (
    <div lang="fr" className="tef">
      <button className="secondary" onClick={back}>Épreuves du TEF Canada</button>
      <h3>{heading}</h3>
      <p>{questions.length} questions · {limits[section]} minutes pour l’ensemble du test.</p>
      <p>{listening ? 'Les questions sont regroupées par extrait. Vous pouvez écouter chaque extrait autant de fois que nécessaire.' : 'Les questions sont regroupées par document. Vous pouvez revenir aux questions précédentes.'}</p>
      <button onClick={() => setDeadline(Date.now() + limits[section] * 60_000)}>Commencer le test</button>
    </div>
  );

  if (finish !== null) {
    const correct = questions.filter((item, position) => item.correct === answers[position]).length;
    const answered = Object.keys(answers).length;
    return (
      <div lang="fr" className="tef">
        <button className="secondary" onClick={back}>Épreuves du TEF Canada</button>
        <h3>Résultats · {heading}</h3>
        {finish === 'expired' && <p role="status">Temps écoulé.</p>}
        <p><strong>{correct} / {questions.length}</strong> bonnes réponses · {answered - correct} erreurs · {questions.length - answered} sans réponse.</p>
        <h4>Correction</h4>
        {questions.map((item, position) => (
          <article className="tef-correction" key={position}>
            {(position === 0 || item.group !== questions[position - 1].group) && (
              <details><summary>{listening ? 'Transcription' : 'Document'} {item.group + 1}</summary><p>{item.source}</p></details>
            )}
            <p><strong>{position + 1}. {item.prompt}</strong></p>
            <p>Votre réponse : {item.choices[answers[position]] ?? 'Sans réponse'}</p>
            <p>Bonne réponse : {item.choices[item.correct]}</p>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div lang="fr" className="tef">
      <h3>{heading}</h3>
      <div className="tef-actions">
        <strong role="timer" aria-label="Temps restant">{Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}</strong>
        <button className="end-test" onClick={() => setFinish(Date.now() >= deadline ? 'expired' : 'manual')}>Terminer le test</button>
      </div>
      <p>Question {index + 1} / {questions.length} · {Object.keys(answers).length} réponses</p>
      {listening ? (
        <>
          <button className="secondary" onClick={play}>{playing ? 'Réécouter l’extrait' : 'Écouter l’extrait'} {question.group + 1}</button>
          {audioError && <p role="alert">Audio indisponible. Vérifiez qu’une voix française est activée sur votre appareil.</p>}
        </>
      ) : <blockquote>{question.source}</blockquote>}
      <fieldset key={index}>
        <legend>{question.prompt}</legend>
        {question.choices.map((option, position) => (
          <label className="tef-choice" key={option}>
            <input type="radio" name="tef-answer" checked={answers[index] === position} onChange={() => {
              if (Date.now() >= deadline) {
                setFinish('expired');
                return;
              }
              setAnswers(previous => ({ ...previous, [index]: position }));
            }} />
            {option}
          </label>
        ))}
      </fieldset>
      <div className="tef-actions">
        <button className="secondary" disabled={index === 0} onClick={() => move(index - 1)}>Précédente</button>
        <button className="secondary" disabled={index === questions.length - 1} onClick={() => move(index + 1)}>Suivante</button>
      </div>
    </div>
  );
}
