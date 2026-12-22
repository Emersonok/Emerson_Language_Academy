import { useEffect, useRef, useState } from 'react';
import MindGame from './mind-game';
import GrammarExercises from './grammar/exercises';
import ReadingLibrary from './reading/library';
import VocabularyLibrary from './vocabulary/library';
import InteractionLibrary from './interaction/library';
import WritingLibrary from './writing/library';
import BrightPractice from './bright/practice';
import TefPractice from './tef/practice';
import DelfPractice from './delf/practice';
import DalfPractice from './dalf/practice';
import TcfPractice from './tcf/practice';
import IeltsPractice from './ielts/practice';
import ToeflPractice from './toefl/practice';
import GrammarTips from './tips/library';

type Activity = {
  id: string;
  title: string;
  description: string;
  exams?: readonly string[];
};

const studentCopy = {
  en: {
    name: 'English',
    welcome: (name: string) => `Welcome, ${name}.`,
    title: 'Your English learning space',
    back: 'All activities',
    comingSoon: 'This activity is in development.',
    examsTitle: 'Exams we’ll cover',
    activities: [
      { id: 'mind-game', title: 'Mind Game', description: 'Memorize English words, then type them from memory before you run out of lives.' },
      { id: 'proficiency', title: 'Proficiency Tests', description: 'Explore the exams and find the one you want to prepare for.', exams: ['IELTS', 'TOEFL', 'Bright English'] },
      { id: 'grammar', title: 'Grammar Exercises', description: 'Practise tenses, word order, and sentence structure in English.' },
      { id: 'tips', title: 'Grammar Tips', description: 'Look up English grammar rules with explanations, examples, and common corrections.' },
      { id: 'vocabulary', title: 'Vocabulary & Expressions', description: 'Learn useful words and everyday expressions in context.' },
      { id: 'reading', title: 'Reading', description: 'Read short stories in English, from romance and comedy to adventure and mystery.' },
      { id: 'listening-video', title: 'Audio Listening & Video', description: 'Listen to spoken English and watch clips to practise understanding natural speech.' },
      { id: 'interaction', title: 'Interaction', description: 'Practise speaking with conversation questions and interview role-plays.' },
      { id: 'writing', title: 'Writing', description: 'Choose a level and practise writing messages, stories, and arguments.' },
    ],
    switchLanguage: 'Change language',
    signOut: 'Sign out',
  },
  fr: {
    name: 'Français',
    welcome: (name: string) => `Bienvenue, ${name} !`,
    title: 'Votre espace d’apprentissage du français',
    back: 'Toutes les activités',
    comingSoon: 'Cette activité est en cours de préparation.',
    examsTitle: 'Examens proposés',
    activities: [
      { id: 'mind-game', title: 'Jeu de mémoire', description: 'Mémorisez des mots français, puis écrivez-les de mémoire avant de perdre toutes vos vies.' },
      { id: 'proficiency', title: 'Tests de niveau', description: 'Découvrez les examens et choisissez celui que vous souhaitez préparer.', exams: ['DELF', 'DALF', 'Bright French Test', 'TEF Canada', 'TCF Canada'] },
      { id: 'grammar', title: 'Exercices de grammaire', description: 'Entraînez-vous à utiliser les temps, les accords et la structure des phrases en français.' },
      { id: 'tips', title: 'Conseils de grammaire', description: 'Consultez les règles de grammaire française, leurs exemples et les erreurs fréquentes à corriger.' },
      { id: 'vocabulary', title: 'Vocabulaire et expressions', description: 'Apprenez des mots utiles et des expressions du quotidien en contexte.' },
      { id: 'reading', title: 'Lecture', description: 'Lisez des histoires courtes en français, de la romance à l’aventure en passant par le mystère.' },
      { id: 'listening-video', title: 'Écoute et vidéo', description: 'Écoutez du français parlé et regardez des vidéos pour mieux comprendre les échanges naturels.' },
      { id: 'interaction', title: 'Interaction', description: 'Pratiquez l’expression orale avec des questions de conversation et des simulations d’entretien.' },
      { id: 'writing', title: 'Expression écrite', description: 'Choisissez un niveau et entraînez-vous à rédiger des messages, des récits et des textes argumentés.' },
    ],
    switchLanguage: 'Changer de langue',
    signOut: 'Se déconnecter',
  },
};

export { studentCopy };
export type StudentLanguage = keyof typeof studentCopy;

function ActivityMenu({ language }: { language: StudentLanguage }) {
  const copy = studentCopy[language];
  const [activity, setActivity] = useState<Activity | null>(null);
  const [exam, setExam] = useState<'bright' | 'tef' | 'delf' | 'dalf' | 'tcf' | 'toefl' | 'ielts' | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lastButton = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activity) heading.current?.focus();
    else lastButton.current?.focus();
  }, [activity]);

  if (activity) {
    const hasContent = ['mind-game', 'grammar', 'reading', 'vocabulary', 'interaction', 'writing', 'tips', 'proficiency'].includes(activity.id);
    return (
      <section className="panel activity-detail" aria-labelledby="activity-title">
        <button type="button" className="secondary" onClick={() => { setActivity(null); setExam(null); }}>{copy.back}</button>
        <h2 id="activity-title" ref={heading} tabIndex={-1}>{activity.title}</h2>
        {activity.id === 'mind-game' && <MindGame language={language} />}
        {activity.id === 'grammar' && <GrammarExercises language={language} />}
        {activity.id === 'reading' && <ReadingLibrary language={language} />}
        {activity.id === 'vocabulary' && <VocabularyLibrary language={language} />}
        {activity.id === 'interaction' && <InteractionLibrary language={language} />}
        {activity.id === 'writing' && <WritingLibrary language={language} />}
        {activity.id === 'tips' && <GrammarTips language={language} />}
        {!hasContent && <p>{activity.description}</p>}
        {activity.id === 'proficiency' && exam === 'bright' && <BrightPractice language={language} />}
        {activity.id === 'proficiency' && exam === 'tef' && <TefPractice />}
        {activity.id === 'proficiency' && exam === 'delf' && <DelfPractice />}
        {activity.id === 'proficiency' && exam === 'dalf' && <DalfPractice />}
        {activity.id === 'proficiency' && exam === 'tcf' && <TcfPractice />}
        {activity.id === 'proficiency' && exam === 'ielts' && <IeltsPractice />}
        {activity.id === 'proficiency' && exam === 'toefl' && <ToeflPractice />}
        {exam && <button type="button" className="secondary exam-back" onClick={() => setExam(null)}>{copy.examsTitle}</button>}
        {activity.exams && !exam && (
          <>
            <h3>{copy.examsTitle}</h3>
            <ul className="exam-list">
              {activity.exams.map(name => {
                const practice = name.startsWith('Bright') ? 'bright' : name === 'TEF Canada' ? 'tef' : name === 'DELF' ? 'delf' : name === 'DALF' ? 'dalf' : name === 'TCF Canada' ? 'tcf' : name === 'TOEFL' ? 'toefl' : name === 'IELTS' ? 'ielts' : null;
                return <li key={name}>{practice ? <button onClick={() => setExam(practice)}>{name}</button> : <>{name} · {copy.comingSoon}</>}</li>;
              })}
            </ul>
          </>
        )}
        {!hasContent && <p className="activity-status">{copy.comingSoon}</p>}
      </section>
    );
  }

  return (
    <section className="activity-menu" aria-labelledby="activity-menu-title">
      <h2 id="activity-menu-title">{copy.title}</h2>
      <div className="activity-grid">
        {copy.activities.map(item => (
          <button
            key={item.id}
            type="button"
            className={`activity-card activity-card--${item.id}`}
            aria-labelledby={`activity-label-${item.id}`}
            aria-describedby={`activity-description-${item.id}`}
            ref={button => {
              if (button && lastButton.current?.id === button.id) lastButton.current = button;
            }}
            id={`activity-button-${item.id}`}
            onClick={event => {
              lastButton.current = event.currentTarget;
              setActivity(item);
            }}
          >
            <span className="activity-card-title" id={`activity-label-${item.id}`}>{item.title}</span>
            <span className="activity-card-description" id={`activity-description-${item.id}`}>{item.description}</span>
            <span className="activity-card-arrow" aria-hidden="true">→</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function StudentSpace({
  name,
  language,
  onLanguageChange,
}: {
  name: string;
  language: StudentLanguage | null;
  onLanguageChange: (language: StudentLanguage | null) => void;
}) {
  if (!language) {
    return (
      <section className="dashboard panel language-picker" aria-labelledby="language-title">
        <h1 id="language-title">Choose your language</h1>
        <p lang="fr">Choisissez votre langue</p>
        <div className="language-options">
          <button type="button" lang="en" onClick={() => onLanguageChange('en')}>{studentCopy.en.name}</button>
          <button type="button" lang="fr" onClick={() => onLanguageChange('fr')}>{studentCopy.fr.name}</button>
        </div>
      </section>
    );
  }

  const copy = studentCopy[language];
  return (
    <div className="dashboard">
      <h1>{copy.welcome(name)}</h1>
      <button className="secondary language-switch" type="button" onClick={() => onLanguageChange(null)}>
        {copy.switchLanguage}
      </button>
      <ActivityMenu key={language} language={language} />
    </div>
  );
}
