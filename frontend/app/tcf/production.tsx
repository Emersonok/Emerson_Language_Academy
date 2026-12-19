import { useEffect, useState } from 'react';
import { situations } from './bank';

const oralTimes = [120, 120, 210, 270];
const oralStages = ['Tâche 1 · Entretien dirigé', 'Tâche 2 · Préparation', 'Tâche 2 · Interaction', 'Tâche 3 · Point de vue'];
const writingRanges = [[60, 120], [120, 150], [120, 180]];
const interview = [
  'Parlez de votre quartier et décrivez un endroit que vous fréquentez.',
  'Présentez votre logement et racontez comment vous l’avez choisi.',
  'Parlez d’une personne qui vous a aidé dans vos démarches.',
  'Présentez un métier qui vous intéresse et expliquez pourquoi.',
  'Parlez d’un projet que vous aimeriez réaliser pendant votre temps libre.',
  'Décrivez une activité manuelle que vous appréciez ou aimeriez essayer.',
  'Parlez d’un outil numérique que vous utilisez régulièrement.',
  'Décrivez votre trajet habituel et dites ce que vous amélioreriez.',
  'Présentez une visite qui vous a marqué et racontez un souvenir.',
  'Parlez de votre rapport au sport et de vos habitudes.',
  'Décrivez une habitude quotidienne que vous avez changée.',
  'Parlez d’un média que vous consultez et expliquez ce que vous y cherchez.',
  'Racontez un déplacement récent et dites comment vous l’avez organisé.',
  'Présentez un service que vous utilisez souvent dans votre ville.',
  'Décrivez une journée ordinaire et parlez de vos priorités.',
  'Parlez d’un souvenir familial et de la façon dont vous le conservez.',
  'Parlez d’un repas que vous aimez et des occasions où vous le prenez.',
  'Décrivez un lieu que vous aimeriez visiter et expliquez votre choix.',
  'Décrivez votre mode de vie actuel et un changement que vous envisagez.',
  'Parlez d’un moment où vous avez dû demander de l’aide.',
];
const debate = [
  'Les villes devraient-elles réserver davantage d’espace aux jardins partagés ?',
  'Faut-il encourager les voisins à organiser eux-mêmes des activités communes ?',
  'Les services publics devraient-ils rester accessibles sans rendez-vous ?',
  'Les écoles devraient-elles consacrer plus de temps à la découverte des métiers ?',
  'Est-il souhaitable d’éteindre l’éclairage public une partie de la nuit ?',
  'Faut-il apprendre à réparer ses vêtements à l’école ?',
  'Les administrations devraient-elles imposer les démarches en ligne ?',
  'Les habitants devraient-ils participer directement aux décisions d’aménagement ?',
  'Faut-il privilégier l’apprentissage pratique dans les musées ?',
  'Les activités sportives pour les jeunes devraient-elles être gratuites ?',
  'Les aides aux économies d’énergie devraient-elles cibler d’abord les locataires ?',
  'Les écoles devraient-elles enseigner la vérification des informations en ligne ?',
  'La gratuité des transports publics est-elle la meilleure façon de les développer ?',
  'Faut-il limiter la circulation des véhicules de livraison en centre-ville ?',
  'La prise de rendez-vous en ligne améliore-t-elle toujours l’accès aux soins ?',
  'Les archives privées devraient-elles être plus facilement accessibles au public ?',
  'Les cantines devraient-elles laisser chaque élève choisir la taille de sa portion ?',
  'Les petites villes devraient-elles investir davantage dans les transports collectifs ?',
  'Le logement partagé devrait-il être davantage encouragé ?',
  'Faut-il refaire entièrement les lieux publics anciens pour en améliorer l’accessibilité ?',
];
const words = (value: string) => value.trim().split(/\s+/).filter(Boolean).length;

export default function TcfProduction({ speaking }: { speaking: boolean }) {
  const [selected, select] = useState<number | null>(null);
  const [stage, setStage] = useState(0);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [finished, setFinished] = useState<'stage' | 'complete' | null>(null);
  const [drafts, setDrafts] = useState(['', '', '']);

  function startStage(next: number) {
    const length = speaking ? oralTimes[next] : 3600;
    setStage(next);
    setSeconds(length);
    setDeadline(Date.now() + length * 1000);
  }

  useEffect(() => {
    if (deadline === null || finished) return;
    const timer = window.setInterval(() => {
      setSeconds(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    }, 200);
    return () => window.clearInterval(timer);
  }, [deadline, finished]);

  useEffect(() => {
    if (deadline !== null && seconds === 0 && !finished) setFinished(speaking && stage < oralStages.length - 1 ? 'stage' : 'complete');
  }, [deadline, seconds, finished, speaking, stage]);

  function choose(index: number | null) {
    select(index);
    setStage(0);
    setDeadline(null);
    setSeconds(0);
    setFinished(null);
    setDrafts(['', '', '']);
  }

  if (selected === null) return <>
    <p>{speaking ? 'Chaque simulation comporte un entretien, une interaction et un point de vue. Préparez uniquement la tâche 2.' : 'Chaque simulation comporte trois tâches à rédiger en 60 minutes.'}</p>
    <ol className="tef-topics">{debate.map((topic, index) => <li key={topic}>
      <button className="secondary" onClick={() => choose(index)}>Simulation {index + 1} · {situations[index][0]}</button>
    </li>)}</ol>
  </>;

  const [activity, place, hour, object, aim, issue, solution, icon] = situations[selected];
  const writingPrompts = [
    `Écrivez à un proche pour lui proposer ${activity}. Indiquez où et quand le retrouver, ce qu’il faut apporter et pourquoi cette activité vous intéresse.`,
    `Vous avez assisté à ${activity}. Rédigez un article pour le site de votre quartier. Racontez un moment précis, donnez votre avis sur l’organisation et proposez une amélioration.`,
    `Le journal de quartier ouvre un débat : « ${debate[selected]} » Présentez les deux points de vue avec vos propres mots, puis prenez position et justifiez votre avis.`,
  ];

  if (deadline === null) return <>
    <button className="secondary" onClick={() => choose(null)}>Toutes les simulations</button>
    <h4>Simulation {selected + 1} · {activity}</h4>
    <p>{speaking ? 'Durée : 12 minutes, dont 2 minutes de préparation pour l’interaction. Entraînez-vous avec un partenaire qui joue le rôle de l’examinateur.' : 'Durée : 60 minutes pour les trois tâches. Les consignes indiquent le nombre de mots attendu.'}</p>
    <button onClick={() => startStage(0)}>Commencer la simulation</button>
  </>;

  if (finished) {
    if (finished === 'stage') return <>
      <p role="status">Temps écoulé pour cette étape.</p>
      <p>Étape suivante : {oralStages[stage + 1]}.</p>
      <div className="tef-actions">
        <button onClick={() => { setFinished(null); startStage(stage + 1); }}>Commencer l’étape suivante</button>
        <button className="end-test" onClick={() => setFinished('complete')}>Terminer le test</button>
      </div>
    </>;
    return <>
      <button className="secondary" onClick={() => choose(null)}>Toutes les simulations</button>
      <h4>Bilan de la simulation</h4>
      <p>Relisez votre travail ou faites-le évaluer par votre enseignant. Les productions officielles sont évaluées par des correcteurs.</p>
      <ul>
        {speaking ? <>
          <li>Ai-je répondu aux questions personnelles avec des précisions ?</li>
          <li>Ai-je posé des questions variées et réagi aux réponses de mon interlocuteur ?</li>
          <li>Ai-je défendu un point de vue avec des arguments et des exemples ?</li>
        </> : <>
          <li>Ai-je répondu à la situation et choisi un registre adapté au destinataire ?</li>
          <li>Ai-je organisé mon texte avec des paragraphes et des liens clairs ?</li>
          <li>Ai-je reformulé les deux documents avant de défendre mon avis ?</li>
        </>}
      </ul>
      {!speaking && drafts.map((draft, index) => <article className="tef-correction" key={index}>
        <h4>Tâche {index + 1} · {words(draft)} mots</h4>
        <p>{words(draft) >= writingRanges[index][0] && words(draft) <= writingRanges[index][1] ? 'Longueur attendue respectée.' : `Longueur attendue : ${writingRanges[index][0]} à ${writingRanges[index][1]} mots.`}</p>
        <p className="delf-document">{draft || 'Sans réponse'}</p>
      </article>)}
    </>;
  }

  return <>
    <div className="tef-actions">
      <strong role="timer">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</strong>
      <button className="end-test" onClick={() => setFinished('complete')}>Terminer le test</button>
    </div>
    {speaking ? <>
      <h4>{oralStages[stage]}</h4>
      {stage === 0 ? <p>{interview[selected]} Répondez ensuite aux questions de l’examinateur.</p> : <>
        <p>{stage === 3 ? `${debate[selected]} Défendez votre avis à l’aide d’exemples et répondez à une objection.` : 'Vous appelez la personne responsable. Renseignez-vous sur les conditions de participation, les horaires et les possibilités en cas d’empêchement.'}</p>
        <figure className={`tef-flyer tef-flyer--${['plum', 'moss', 'ocean', 'gold', 'clay'][selected % 5]} tef-flyer--layout-${selected % 4}`}>
          <div className="tef-flyer-paper">
            <div className="tef-flyer-art" aria-hidden="true"><span>{icon}</span></div>
            <div className="tef-flyer-copy">
              <p className="tef-flyer-publisher">{stage === 3 ? 'La tribune du quartier' : 'Agenda local'}</p>
              <h5>{stage === 3 ? debate[selected] : activity}</h5>
              {stage === 3 ? null : <><p>Rendez-vous {hour}. Lieu : {place}.</p><p className="tef-flyer-detail">À apporter : {object}.</p></>}
            </div>
          </div>
        </figure>
      </>}
      {stage < oralStages.length - 1 && <button className="secondary" onClick={() => startStage(stage + 1)}>Passer à l’étape suivante</button>}
      {stage === oralStages.length - 1 && <button onClick={() => setFinished('complete')}>Voir le bilan</button>}
    </> : <>
      <div className="tef-actions" aria-label="Tâches">
        {writingPrompts.map((_, index) => <button key={index} className={index === stage ? '' : 'secondary'} aria-pressed={index === stage} onClick={() => setStage(index)}>Tâche {index + 1}</button>)}
      </div>
      <p>{writingPrompts[stage]}</p>
      {stage === 2 && <>
        <blockquote><strong>Document 1.</strong> Le projet mérite d’être soutenu parce qu’il peut {aim}. Une période d’essai permettrait de recueillir les premiers avis et d’adapter le dispositif aux personnes qui en ont le plus besoin.</blockquote>
        <blockquote><strong>Document 2.</strong> L’intention est compréhensible, mais il reste une difficulté : {issue}. Avant de déployer le dispositif, les responsables devraient {solution}. Le succès se jugera aux effets concrets du changement.</blockquote>
      </>}
      <label htmlFor="tcf-response">Votre texte</label>
      <textarea id="tcf-response" rows={10} value={drafts[stage]} onChange={event => {
        const value = event.target.value;
        setDrafts(previous => previous.map((draft, index) => index === stage ? value : draft));
      }} />
      <p>{words(drafts[stage])} mots · objectif : {writingRanges[stage][0]} à {writingRanges[stage][1]} mots</p>
    </>}
  </>;
}
