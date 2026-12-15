import { useEffect, useRef, useState } from 'react';
import type { StudentLanguage } from '../student-space';
import { english, french, type Category } from './entries';

const copy = {
  en: {
    choose: 'Choose a category',
    back: 'All expression categories',
    count: (total: number) => `${total} expressions`,
  },
  fr: {
    choose: 'Choisissez une catégorie',
    back: 'Toutes les catégories d’expressions',
    count: (total: number) => `${total} expressions`,
  },
};

export default function VocabularyLibrary({ language }: { language: StudentLanguage }) {
  const [selected, setSelected] = useState<Category | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lastCategory = useRef<string | null>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const text = copy[language];
  const categories = language === 'en' ? english : french;

  useEffect(() => {
    if (selected) heading.current?.focus();
    else if (lastCategory.current) buttons.current.get(lastCategory.current)?.focus();
  }, [selected]);

  if (selected) {
    return (
      <section className="vocab-category" aria-labelledby="vocab-category-title">
        <button className="secondary" type="button" onClick={() => setSelected(null)}>{text.back}</button>
        <h3 id="vocab-category-title" ref={heading} tabIndex={-1}>{selected.title}</h3>
        <p>{text.count(selected.entries.length)}</p>
        <ol className="vocab-entries">
          {selected.entries.map(([term, meaning, first, second]) => (
            <li key={term}>
              <h4>{term}</h4>
              <p>{meaning}</p>
              <ul className="vocab-examples">
                <li>{first}</li>
                <li>{second}</li>
              </ul>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section className="vocab-library" aria-labelledby="vocab-library-title">
      <h3 id="vocab-library-title">{text.choose}</h3>
      <div className="vocab-grid">
        {categories.map(category => (
          <button key={category.id} className="secondary" type="button" ref={button => {
            if (button) buttons.current.set(category.id, button);
            else buttons.current.delete(category.id);
          }} onClick={() => {
            lastCategory.current = category.id;
            setSelected(category);
          }}>
            <strong>{category.title}</strong>
            <span>{text.count(category.entries.length)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
