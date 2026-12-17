import { useEffect, useRef, useState } from 'react';
import type { StudentLanguage } from '../student-space';
import { english } from './english';
import { french } from './french';
import type { Guide } from './guide';

const copy = {
  en: { choose: 'Choose a grammar topic', back: 'All grammar topics', mistake: 'Common mistake', corrected: 'Correct form' },
  fr: { choose: 'Choisissez un point de grammaire', back: 'Tous les points de grammaire', mistake: 'Erreur fréquente', corrected: 'Forme correcte' },
};

export default function GrammarTips({ language }: { language: StudentLanguage }) {
  const [selected, setSelected] = useState<Guide | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lastGuide = useRef<Guide | null>(null);
  const buttons = useRef(new Map<Guide, HTMLButtonElement>());
  const text = copy[language];
  const topics = language === 'en' ? english : french;

  useEffect(() => {
    if (selected) heading.current?.focus();
    else if (lastGuide.current) buttons.current.get(lastGuide.current)?.focus();
  }, [selected]);

  if (selected) {
    const [incorrect, corrected] = selected.commonMistake;
    return (
      <article className="grammar-guide" aria-labelledby="grammar-guide-title">
        <button className="secondary" type="button" onClick={() => setSelected(null)}>{text.back}</button>
        <h3 id="grammar-guide-title" ref={heading} tabIndex={-1}>{selected.title}</h3>
        {selected.rules.map(rule => (
          <section className="grammar-guide-rule" key={rule.title}>
            <h4>{rule.title}</h4>
            <p>{rule.explanation}</p>
            <ul className="vocab-examples">
              {rule.examples.map(example => <li key={example}>{example}</li>)}
            </ul>
          </section>
        ))}
        <dl className="grammar-guide-correction">
          <dt>{text.mistake}</dt>
          <dd>{incorrect}</dd>
          <dt>{text.corrected}</dt>
          <dd>{corrected}</dd>
        </dl>
      </article>
    );
  }

  return (
    <section aria-labelledby="grammar-tips-title">
      <h3 id="grammar-tips-title">{text.choose}</h3>
      <div className="conversation-grid grammar-guide-grid">
        {topics.map(topic => (
          <button key={topic.title} type="button" className="secondary" ref={button => {
            if (button) buttons.current.set(topic, button);
            else buttons.current.delete(topic);
          }} onClick={() => {
            lastGuide.current = topic;
            setSelected(topic);
          }}>{topic.title}</button>
        ))}
      </div>
    </section>
  );
}
