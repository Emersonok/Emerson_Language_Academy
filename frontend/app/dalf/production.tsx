import { useEffect, useState } from 'react';
import { dossiers, sourcesFor, type Level } from './bank';

const count = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

export default function DalfProduction({ level, oral }: { level: Level; oral: boolean }) {
  const [series, setSeries] = useState(0);
  const [index, select] = useState<number | null>(null);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [stage, setStage] = useState<'source' | 'preparation' | 'response' | 'result'>('source');
  const [draft, setDraft] = useState(['', '']);
  const [plays, setPlays] = useState(0);
  const [audioError, setAudioError] = useState(false);
  const c2 = level === 'C2';

  function begin(next: 'preparation' | 'response', duration: number) {
    window.speechSynthesis?.cancel();
    setStage(next);
    setSeconds(duration * 60);
    setDeadline(Date.now() + duration * 60_000);
  }

  useEffect(() => {
    if (deadline === null || stage === 'result') return;
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(remaining);
      if (!remaining) {
        setDeadline(null);
        if (stage === 'response') setStage('result');
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [deadline, stage]);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  function open(next: number | null) {
    window.speechSynthesis?.cancel();
    select(next);
    setStage('source');
    setDeadline(null);
    setSeconds(0);
    setDraft(['', '']);
    setPlays(0);
    setAudioError(false);
  }

  if (index === null) return <>
    <div className="tef-actions" aria-label="Séries">
      {[0, 1].map(value => <button key={value} aria-pressed={value === series} className={value === series ? '' : 'secondary'} onClick={() => setSeries(value)}>Série {value + 1}</button>)}
    </div>
    <p>20 sujets par série · {oral ? (c2 ? 'deux écoutes, 1 h de préparation et 30 min de passation' : '1 h de préparation et 30 min de passation') : (c2 ? '3 h 30 par sujet' : '2 h 30 par sujet')}</p>
    <ol className="tef-topics">{dossiers.map(([title], position) => <li key={title}><button className="secondary" onClick={() => open(position)}>{position + 1}. {title}</button></li>)}</ol>
  </>;

  const [, , , , , icon] = dossiers[index];
  const source = sourcesFor(index, series);
  const writtenAdvice = c2
    ? 'Vérifiez que votre texte atteint 700 mots, mobilise plusieurs documents, distingue leurs arguments et apporte un raisonnement personnel adapté au destinataire.'
    : 'Vérifiez la fidélité et la neutralité de la synthèse. Dans l’essai, défendez votre position avec des exemples et répondez à une objection.';
  const oralAdvice = c2
    ? 'Vérifiez que votre compte rendu restitue la structure du document, que votre développement pose une problématique et que vous répondez aux objections du jury.'
    : 'Vérifiez la structure de l’exposé, la mise en relation des documents et votre capacité à répondre aux objections sans perdre le fil.';
  const texts = [
    ['Document 1 · Éditorial', source.editorial],
    ['Document 2 · Rapport', source.report],
    ['Document 3 · Contribution au débat', source.counter],
  ];

  function play() {
    const speech = window.speechSynthesis;
    const voice = speech?.getVoices().find(item => item.lang.toLowerCase().startsWith('fr'));
    if (!speech || typeof SpeechSynthesisUtterance === 'undefined' || (!voice && speech.getVoices().length > 0)) {
      setAudioError(true);
      return;
    }
    speech.cancel();
    setAudioError(false);
    const clip = new SpeechSynthesisUtterance(source.interview);
    clip.lang = voice?.lang ?? 'fr-FR';
    if (voice) clip.voice = voice;
    clip.onerror = event => {
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      setAudioError(true);
      setPlays(previous => Math.max(0, previous - 1));
    };
    setPlays(previous => previous + 1);
    speech.speak(clip);
  }

  return <>
    <button className="secondary" onClick={() => open(null)}>Tous les sujets</button>
    <h4>{source.title}</h4>
    {oral && <figure className={`tef-flyer tef-flyer--${['ink', 'moss', 'gold', 'ocean', 'plum'][index % 5]} tef-flyer--layout-${index % 4}`}>
      <div className="tef-flyer-paper">
        <div className="tef-flyer-art" aria-hidden="true"><span>{icon}</span></div>
        <div className="tef-flyer-copy">
          <p className="tef-flyer-publisher">{c2 ? 'Débat public · dossier sonore' : 'Dossier de presse'}</p>
          <h5>{source.title}</h5>
          <p>{series === 0 ? 'À quelles conditions faudrait-il soutenir cette initiative ?' : 'Quels critères devraient guider la décision ?'}</p>
        </div>
      </div>
    </figure>}
    {stage === 'result' ? <>
      <h4>Bilan du sujet</h4>
      <p>{oral ? oralAdvice : writtenAdvice}</p>
      <p>Faites évaluer votre production avec les critères officiels accessibles depuis le bilan du niveau.</p>
      {c2 && oral && <details><summary>Transcription du dossier sonore</summary><p>{source.interview}</p></details>}
      {!oral && draft.slice(0, c2 ? 1 : 2).map((text, position) => <article className="tef-correction" key={position}>
        <h4>{c2 ? 'Texte structuré' : position === 0 ? 'Synthèse' : 'Essai argumenté'} · {count(text)} mots</h4>
        <p className="delf-document">{text || 'Sans réponse'}</p>
      </article>)}
    </> : <>
      <div className="tef-actions">
        {deadline !== null && <strong role="timer" aria-label="Temps restant">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</strong>}
        {<button className="end-test" onClick={() => { window.speechSynthesis?.cancel(); setStage('result'); }}>Terminer le test</button>}
      </div>
      {oral ? <>
        {c2 ? <>
          <p>Écoutez le document, puis préparez un compte rendu fidèle (5 à 10 min), un développement personnel (environ 10 min) et un débat avec le jury (environ 10 min).</p>
          {stage === 'source' && <>
            <button className="secondary" disabled={plays >= 2} onClick={play}>Écouter le dossier ({plays}/2)</button>
            {audioError && <p role="alert">Audio indisponible. Vérifiez la voix française de votre appareil.</p>}
          </>}
        </> : <>
          <p>Dégagez la problématique commune, mobilisez les documents dans un exposé structuré, puis défendez votre position lors de l’entretien avec le jury.</p>
          {texts.map(([title, text]) => <blockquote key={title}><strong>{title}.</strong> {text}</blockquote>)}
        </>}
        {stage === 'source' && <button onClick={() => begin('preparation', 60)}>Commencer la préparation · 60 min</button>}
        {stage === 'preparation' && <button onClick={() => begin('response', 30)}>Commencer la passation · 30 min</button>}
        {stage === 'response' && <p>Présentez votre exposé à voix haute, puis débattez avec votre partenaire.</p>}
      </> : <>
        {stage === 'source' ? <button onClick={() => begin('response', c2 ? 210 : 150)}>Commencer la rédaction</button> : <>
          {(c2 ? texts : texts.slice(0, 2)).map(([title, text]) => <blockquote key={title}><strong>{title}.</strong> {text}</blockquote>)}
          {c2 ? <p>{series === 0 ? 'Rédigez une tribune destinée à un quotidien national.' : 'Rédigez un rapport destiné au comité chargé de décider.'} Organisez votre argumentation, mobilisez les documents et ajoutez des exemples personnels (700 mots minimum).</p> : <>
            <p>Rédigez d’abord une synthèse neutre, structurée et fidèle aux documents (200 à 240 mots).</p>
            <p>Rédigez ensuite {series === 0 ? 'un article d’opinion pour un journal local' : 'une lettre argumentée au comité responsable'}. Défendez votre position et répondez à une objection (250 mots minimum).</p>
          </>}
          {draft.slice(0, c2 ? 1 : 2).map((text, position) => <div className="dalf-draft" key={position}>
            <label htmlFor={`dalf-draft-${position}`}>{c2 ? 'Texte structuré' : position === 0 ? 'Votre synthèse' : 'Votre essai argumenté'}</label>
            <textarea id={`dalf-draft-${position}`} rows={10} value={text} onChange={event => {
              const value = event.target.value;
              setDraft(previous => previous.map((item, index) => index === position ? value : item));
            }} />
            <p>{count(text)} mots</p>
          </div>)}
        </>}
      </>}
    </>}
  </>;
}
