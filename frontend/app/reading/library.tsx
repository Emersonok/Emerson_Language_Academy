import { useEffect, useRef, useState } from 'react';
import type { StudentLanguage } from '../student-space';
import { genres, stories } from './stories';

type Story = typeof stories[number];

const copy = {
  en: {
    title: 'Short stories',
    count: (total: number) => `${total} stories`,
    back: 'All stories',
  },
  fr: {
    title: 'Histoires courtes',
    count: (total: number) => `${total} histoires`,
    back: 'Toutes les histoires',
  },
};

export default function ReadingLibrary({ language }: { language: StudentLanguage }) {
  const [selected, setSelected] = useState<Story | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lastStory = useRef<string | null>(null);
  const titles = useRef(new Map<string, HTMLButtonElement>());
  const text = copy[language];

  useEffect(() => {
    if (selected) heading.current?.focus();
    else if (lastStory.current) titles.current.get(lastStory.current)?.focus();
  }, [selected]);

  if (selected) {
    const edition = selected[language];
    return (
      <article className="story-reader" aria-labelledby="story-title">
        <button type="button" className="secondary" onClick={() => setSelected(null)}>{text.back}</button>
        <p className="story-genre">{genres[selected.genre][language]}</p>
        <h3 id="story-title" ref={heading} tabIndex={-1}>{edition.title}</h3>
        <div className="story-prose">
          {edition.text.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </article>
    );
  }

  return (
    <section className="story-library" aria-labelledby="story-library-title">
      <h3 id="story-library-title">{text.title}</h3>
      <p>{text.count(stories.length)}</p>
      <ul className="story-list">
        {stories.map(item => (
          <li key={item.id}>
            <button type="button" className="story-option" ref={button => {
              if (button) titles.current.set(item.id, button);
              else titles.current.delete(item.id);
            }} onClick={() => {
              lastStory.current = item.id;
              setSelected(item);
            }}>
              <strong>{item[language].title}</strong>
              <span className="story-genre">{genres[item.genre][language]}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
