import { useEffect, useRef, useState } from 'react';
import type { StudentLanguage } from '../student-space';
import { levels, type Level } from './bank';
import { english } from './english';
import { french } from './french';

const copy = {
  en: {
    choose: 'Choose a level',
    levels: 'All levels',
    instructions: 'Fill in each gap, then show the answer to check your work.',
    count: (total: number) => `${total} questions`,
    show: 'Show answer',
    hide: 'Hide answer',
  },
  fr: {
    choose: 'Choisissez un niveau',
    levels: 'Tous les niveaux',
    instructions: 'Complétez chaque phrase, puis affichez la réponse pour vérifier.',
    count: (total: number) => `${total} questions`,
    show: 'Afficher la réponse',
    hide: 'Masquer la réponse',
  },
};

export default function GrammarExercises({ language }: { language: StudentLanguage }) {
  const [level, setLevel] = useState<Level | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const selected = useRef<Level | null>(null);
  const buttons = useRef(new Map<Level, HTMLButtonElement>());
  const text = copy[language];
  const bank = language === 'en' ? english : french;

  useEffect(() => {
    if (level) heading.current?.focus();
    else if (selected.current) buttons.current.get(selected.current)?.focus();
  }, [level]);

  if (!level) {
    return (
      <section className="grammar-levels" aria-labelledby="grammar-levels-title">
        <h3 id="grammar-levels-title">{text.choose}</h3>
        <div className="grammar-level-grid">
          {levels.map(item => (
            <button key={item} className="secondary" type="button" ref={button => {
              if (button) buttons.current.set(item, button);
              else buttons.current.delete(item);
            }} onClick={() => {
              selected.current = item;
              setLevel(item);
            }}>
              <strong>{item}</strong>
              <span>{text.count(bank[item].length)}</span>
            </button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="grammar-practice" aria-labelledby="grammar-questions-title">
      <button type="button" className="secondary" onClick={() => setLevel(null)}>{text.levels}</button>
      <h3 id="grammar-questions-title" ref={heading} tabIndex={-1}>{level} · {text.count(bank[level].length)}</h3>
      <p>{text.instructions}</p>
      <ol className="grammar-questions">
        {bank[level].map(({ prompt, answer }, index) => (
          <li key={prompt}>
            <p id={`grammar-question-${index + 1}`}>{prompt}</p>
            <details>
              <summary aria-describedby={`grammar-question-${index + 1}`}>
                <span className="grammar-show">{text.show}</span>
                <span className="grammar-hide">{text.hide}</span>
              </summary>
              <p className="grammar-answer">{answer}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
