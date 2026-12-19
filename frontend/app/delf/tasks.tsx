import { useState } from 'react';
import { formats, scenarios, type Level } from './bank';

const speakingTasks: Record<Level, string[]> = {
  A1: ['Entretien dirigé. Présentez-vous et dites ce que vous aimez faire pendant votre temps libre.', 'Échange d’informations. Posez des questions simples à votre partenaire sur son nom, sa ville, ses loisirs et ses disponibilités.', 'Dialogue simulé. Rendez-vous au comptoir de l’activité. Demandez le prix et l’heure, puis réservez une place.'],
  A2: ['Entretien dirigé. Parlez de vos habitudes de sortie et répondez aux questions de votre partenaire.', 'Monologue suivi. Racontez une activité récente. Expliquez avec qui vous êtes allé et ce que vous avez aimé.', 'Interaction. Organisez cette sortie avec votre partenaire. Comparez vos disponibilités et convenez d’un programme.'],
  B1: ['Entretien dirigé. Décrivez une activité que vous pratiquez et expliquez ce qui vous motive.', 'Point de vue. Dégagez le thème de l’annonce et donnez votre avis avec un exemple concret.', 'Interaction. Discutez du changement annoncé avec un responsable. Expliquez le problème, proposez une solution et négociez un accord.'],
  B2: ['Monologue. Présentez la question soulevée par le document, formulez une problématique et défendez votre position avec des arguments et des exemples.', 'Débat. Votre partenaire défend l’autre point de vue. Répondez à ses objections, nuancez une affirmation et proposez une conclusion.'],
};

const writingTasks: Record<Level, [string, string]> = {
  A1: ['Vous souhaitez participer. Remplissez le formulaire d’inscription avec une identité fictive.', 'Écrivez à un ami ou à une amie. Invitez cette personne à l’activité et indiquez le lieu, l’heure et ce que vous voulez faire ensemble.'],
  A2: ['Vous avez participé à une activité de ce type. Racontez comment elle s’est déroulée dans un message à un proche et dites ce que vous avez apprécié.', 'Répondez à la personne qui vous a envoyé cette annonce. Remerciez-la, expliquez votre disponibilité et proposez une solution si nécessaire.'],
  B1: ['Écrivez au responsable du projet. Décrivez la difficulté, expliquez votre point de vue et proposez une solution illustrée par un exemple.', 'Rédigez un article pour le journal du quartier. Présentez le projet, racontez une expérience comparable et expliquez à quelles conditions vous le recommanderiez.'],
  B2: ['Écrivez une lettre argumentée au conseil municipal. Prenez position, comparez deux options, répondez à une objection et formulez une recommandation.', 'Rédigez une tribune pour le journal local. Analysez les effets attendus et les risques, puis défendez une position nuancée en vous appuyant sur des exemples.'],
};

const forms = ['Nom', 'Prénom', 'Date de naissance', 'Ville', 'Adresse électronique', 'Activité choisie'];

export default function DelfTasks({ level, speaking }: { level: Level; speaking: boolean }) {
  const [set, setSet] = useState(0);
  const [selected, select] = useState<number | null>(null);
  const [drafts, save] = useState<Record<string, string>>({});
  const [fields, saveFields] = useState<Record<string, string>>({});
  const key = `${set}-${selected}`;
  const draft = drafts[key] ?? '';
  const scenario = selected === null ? null : scenarios[selected];
  const form = level === 'A1' && set === 0;
  const task = writingTasks[level][set];
  const words = draft.trim().split(/\s+/).filter(Boolean).length;

  return <>
    <div className="tef-actions" aria-label="Séries">
      {[0, 1].map(index => <button key={index} className={set === index ? '' : 'secondary'} aria-pressed={set === index} onClick={() => { setSet(index); select(null); }}>Série {index + 1}</button>)}
    </div>
    <p>{speaking ? formats[level].speaking : `${formats[level].writing} min pour l’épreuve officielle`} · 20 sujets par série</p>
    {scenario === null ? <ol className="tef-topics">
      {scenarios.map(([title], index) => <li key={title}><button className="secondary" onClick={() => select(index)}>{index + 1}. {title}</button></li>)}
    </ol> : <>
      <button className="secondary" onClick={() => select(null)}>Tous les sujets</button>
      <h4>{scenario[0]}</h4>
      {speaking ? <>
        <ol className="delf-instructions">
          {speakingTasks[level].map((instruction, index) => <li key={instruction}>{set === 1 && index === speakingTasks[level].length - 1
            ? `Votre partenaire hésite. ${level === 'A1' ? 'Demandez une autre date et choisissez avec lui un horaire.' : level === 'A2' ? 'Proposez une autre organisation et convenez ensemble d’un compromis.' : 'Défendez une autre solution et répondez à ses objections.'}`
            : instruction}</li>)}
        </ol>
        <figure className={`tef-flyer tef-flyer--${['ocean', 'clay', 'moss', 'plum', 'gold'][selected! % 5]} tef-flyer--layout-${selected! % 4}`} aria-label={`Annonce : ${scenario[0]}`}>
          <div className="tef-flyer-paper">
            <div className="tef-flyer-art" aria-hidden="true"><span>{scenario[8]}</span></div>
            <div className="tef-flyer-copy">
              <p className="tef-flyer-publisher">{level === 'B2' ? 'Le Journal du quartier' : 'Agenda du quartier'}</p>
              <h5>{scenario[0]}</h5>
              <p>Au programme : {scenario[3]}. Rendez-vous {scenario[2]}, à cet endroit : {scenario[1]}.</p>
              {(level === 'B1' || level === 'B2') && <p>Le projet vise à {scenario[6]}. La difficulté signalée concerne {scenario[4]}. L’équipe propose de {scenario[5]}.</p>}
              {level === 'B2' && <p className="tef-flyer-detail">La mesure pourrait toutefois {scenario[7]}. Où placer le compromis ?</p>}
            </div>
          </div>
        </figure>
      </> : <>
        <p>{task}</p>
        <blockquote>Annonce : {scenario[3]}, {scenario[2]}. Lieu : {scenario[1]}.{(level === 'B1' || level === 'B2') && ` L’équipe souhaite ${scenario[6]}, mais doit tenir compte du problème suivant : ${scenario[4]}.`}</blockquote>
        {form ? <div className="delf-form">{forms.map(field => {
          const fieldKey = `${key}-${field}`;
          return <label key={field}>{field}
            <input value={fields[fieldKey] ?? ''} onChange={event => {
              const value = event.target.value;
              saveFields(previous => ({ ...previous, [fieldKey]: value }));
            }} />
          </label>;
        })}</div> : <>
          <label htmlFor="delf-draft">Votre texte</label>
          <textarea id="delf-draft" rows={10} value={draft} onChange={event => {
            const value = event.target.value;
            save(previous => ({ ...previous, [key]: value }));
          }} />
          <p>{words} mots · minimum attendu : {formats[level].words}</p>
        </>}
      </>}
    </>}
  </>;
}
