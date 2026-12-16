import { useEffect, useRef, useState } from 'react';
import { levels, type Level } from '../grammar/bank';
import type { StudentLanguage } from '../student-space';
import { writing } from './prompts';

const copy = {
  en: {
    choose: 'Choose a writing level',
    back: 'All writing levels',
    count: (total: number) => `${total} writing prompts`,
    instructions: 'Choose a prompt and write a response that covers each part of the task.',
  },
  fr: {
    choose: 'Choisissez un niveau d’écriture',
    back: 'Tous les niveaux d’écriture',
    count: (total: number) => `${total} sujets d’écriture`,
    instructions: 'Choisissez un sujet et rédigez une réponse qui couvre chaque partie de la consigne.',
  },
};

export default function WritingLibrary({ language }: { language: StudentLanguage }) {
  const [selected, setSelected] = useState<Level | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lastLevel = useRef<Level | null>(null);
  const buttons = useRef(new Map<Level, HTMLButtonElement>());
  const text = copy[language];

  useEffect(() => {
    if (selected) heading.current?.focus();
    else if (lastLevel.current) buttons.current.get(lastLevel.current)?.focus();
  }, [selected]);

  if (selected) {
    return (
      <section className="writing-level" aria-labelledby="writing-level-title">
        <button className="secondary" type="button" onClick={() => setSelected(null)}>{text.back}</button>
        <h3 id="writing-level-title" ref={heading} tabIndex={-1}>{selected} · {text.count(writing[selected].length)}</h3>
        <p>{text.instructions}</p>
        <ol className="conversation-questions">
          {writing[selected].map(prompt => <li key={prompt.en}>{prompt[language]}</li>)}
        </ol>
      </section>
    );
  }

  return (
    <section aria-labelledby="writing-library-title">
      <h3 id="writing-library-title">{text.choose}</h3>
      <div className="grammar-level-grid">
        {levels.map(level => (
          <button key={level} type="button" className="secondary" ref={button => {
            if (button) buttons.current.set(level, button);
            else buttons.current.delete(level);
          }} onClick={() => {
            lastLevel.current = level;
            setSelected(level);
          }}>
            <strong>{level}</strong>
            <span>{text.count(writing[level].length)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
