import { useEffect, useId, useRef, useState } from 'react';
import type { StudentLanguage } from '../student-space';
import { levels, type Level, type Question } from './bank';
import { english } from './english';
import { french } from './french';
import { getReadings } from './reading';
import { getTranslations, translationLanguages, type TranslationLanguage } from './translation';

const exerciseTypes = ['grammar', 'reading', 'translation'] as const;
type ExerciseType = typeof exerciseTypes[number];

const copy = {
  en: {
    choose: 'Choose a level',
    levels: 'All levels',
    chooseType: 'Choose an exercise type',
    types: 'Exercise types',
    grammar: 'Plain grammar',
    reading: 'Text comprehension',
    translation: 'Translation',
    instructions: 'Fill in each gap, then show the answer to check your work.',
    readInstructions: 'Read each paragraph, then answer the five questions below it.',
    translateInstructions: 'Translate each sentence into the indicated language. Reveal a model translation to compare with yours.',
    chooseLanguage: 'Choose your translation language',
    changeLanguage: 'Change translation language',
    count: (total: number) => `${total} questions`,
    readingCount: '10 texts · 50 questions',
    show: 'Show answer',
    hide: 'Hide answer',
  },
  fr: {
    choose: 'Choisissez un niveau',
    levels: 'Tous les niveaux',
    chooseType: 'Choisissez un type d’exercice',
    types: 'Types d’exercices',
    grammar: 'Grammaire',
    reading: 'Compréhension écrite',
    translation: 'Traduction',
    instructions: 'Complétez chaque phrase, puis affichez la réponse pour vérifier.',
    readInstructions: 'Lisez chaque paragraphe, puis répondez aux cinq questions qui le suivent.',
    translateInstructions: 'Traduisez chaque phrase dans la langue indiquée. Affichez une proposition de traduction pour la comparer à la vôtre.',
    chooseLanguage: 'Choisissez votre langue de traduction',
    changeLanguage: 'Changer de langue de traduction',
    count: (total: number) => `${total} questions`,
    readingCount: '10 textes · 50 questions',
    show: 'Afficher la réponse',
    hide: 'Masquer la réponse',
  },
};

function QuestionList({
  questions, text, source, target, start = 1,
}: {
  questions: Question[];
  text: typeof copy[StudentLanguage];
  source?: TranslationLanguage;
  target?: TranslationLanguage;
  start?: number;
}) {
  const id = useId();
  return (
    <ol className="grammar-questions" start={start}>
      {questions.map(({ prompt, answer }, index) => (
        <li key={prompt}>
          <p id={`${id}-${index}`} lang={source}>{prompt}</p>
          <details>
            <summary aria-describedby={`${id}-${index}`}>
              <span className="grammar-show">{text.show}</span>
              <span className="grammar-hide">{text.hide}</span>
            </summary>
            <p className="grammar-answer" lang={target}>{answer}</p>
          </details>
        </li>
      ))}
    </ol>
  );
}

export default function GrammarExercises({ language }: { language: StudentLanguage }) {
  const [level, setLevel] = useState<Level | null>(null);
  const [type, setType] = useState<ExerciseType | null>(null);
  const [partner, setPartner] = useState<TranslationLanguage | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const navigated = useRef(false);
  const text = copy[language];
  const bank = language === 'en' ? english : french;

  useEffect(() => {
    if (navigated.current) heading.current?.focus();
    navigated.current = true;
  }, [level, type, partner]);

  if (!level) {
    return (
      <section className="grammar-levels" aria-labelledby="grammar-heading">
        <h3 id="grammar-heading" ref={heading} tabIndex={-1}>{text.choose}</h3>
        <div className="grammar-level-grid">
          {levels.map(item => (
            <button key={item} className="secondary" type="button" onClick={() => setLevel(item)}>
              <strong>{item}</strong>
            </button>
          ))}
        </div>
      </section>
    );
  }

  if (!type) {
    return (
      <section className="grammar-practice" aria-labelledby="grammar-heading">
        <button type="button" className="secondary" onClick={() => setLevel(null)}>{text.levels}</button>
        <h3 id="grammar-heading" ref={heading} tabIndex={-1}>{level} · {text.chooseType}</h3>
        <div className="grammar-level-grid">
          {exerciseTypes.map(item => (
            <button key={item} className="secondary" type="button" onClick={() => setType(item)}>
              <strong>{text[item]}</strong>
              <span>{item === 'reading' ? text.readingCount : text.count(item === 'grammar' ? bank[level].length : 50)}</span>
            </button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="grammar-practice" aria-labelledby="grammar-heading">
      <div className="actions">
        <button type="button" className="secondary" onClick={() => { setType(null); setPartner(null); }}>{text.types}</button>
        {type === 'translation' && partner && (
          <button type="button" className="secondary" onClick={() => setPartner(null)}>{text.changeLanguage}</button>
        )}
      </div>
      <h3 id="grammar-heading" ref={heading} tabIndex={-1}>
        {level} · {type === 'translation' && !partner ? text.chooseLanguage : text[type]}
      </h3>
      {type === 'grammar' && (
        <>
          <p>{text.instructions}</p>
          <QuestionList questions={bank[level]} text={text} />
        </>
      )}
      {type === 'reading' && (
        <>
          <p>{text.readInstructions}</p>
          {getReadings(language, level).map(({ title, paragraph, questions }) => (
            <article className="grammar-passage" key={title}>
              <h4>{title}</h4>
              <p>{paragraph}</p>
              <QuestionList questions={questions} text={text} />
            </article>
          ))}
        </>
      )}
      {type === 'translation' && !partner && (
        <div className="grammar-level-grid">
          {(Object.keys(translationLanguages) as TranslationLanguage[]).filter(item => item !== language).map(item => (
            <button key={item} className="secondary" type="button" onClick={() => setPartner(item)}>{translationLanguages[item][language]}</button>
          ))}
        </div>
      )}
      {type === 'translation' && partner && (
        <>
          <p>{text.translateInstructions}</p>
          {getTranslations(level, language, partner).map((questions, index) => {
            const [source, target] = index === 0 ? [language, partner] : [partner, language];
            return (
              <section className="grammar-passage" key={source}>
                <h4>{translationLanguages[source][language]} → {translationLanguages[target][language]}</h4>
                <QuestionList questions={questions} text={text} source={source} target={target} start={index * 25 + 1} />
              </section>
            );
          })}
        </>
      )}
    </section>
  );
}
