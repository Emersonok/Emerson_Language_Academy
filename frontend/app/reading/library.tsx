import { useEffect, useRef, useState } from 'react';
import book from './no-place-to-call-home.json';
import type { StudentLanguage } from '../student-space';
import { genres, stories } from './stories';

type Story = typeof stories[number];

const copy = {
  en: {
    title: 'Reading library',
    count: (total: number) => `${total} short stories · 1 book`,
    book: 'Book · English',
    by: (author: string) => `By ${author}`,
    collection: 'Read the original on Wix',
    chapter: 'Choose a chapter',
    next: 'Next chapter',
    previous: 'Previous chapter',
    back: 'Back to library',
  },
  fr: {
    title: 'Bibliothèque',
    count: (total: number) => `${total} histoires courtes · 1 livre`,
    book: 'Livre · En anglais',
    by: (author: string) => `Par ${author}`,
    collection: 'Lire le texte original sur Wix',
    chapter: 'Choisir un chapitre',
    next: 'Chapitre suivant',
    previous: 'Chapitre précédent',
    back: 'Retour à la bibliothèque',
  },
};

export default function ReadingLibrary({ language }: { language: StudentLanguage }) {
  const [selected, setSelected] = useState<Story | 'book' | null>(null);
  const [chapter, setChapter] = useState(0);
  const chapterHeading = useRef<HTMLHeadingElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lastStory = useRef<string | null>(null);
  const titles = useRef(new Map<string, HTMLButtonElement>());
  const text = copy[language];

  useEffect(() => {
    if (selected) heading.current?.focus();
    else if (lastStory.current) titles.current.get(lastStory.current)?.focus();
  }, [selected]);

  useEffect(() => {
    chapterHeading.current?.focus();
  }, [chapter]);

  if (selected === 'book') {
    const current = book.chapters[chapter];
    return (
      <article className="story-reader book-reader" aria-labelledby="story-title">
        <button type="button" className="secondary" onClick={() => setSelected(null)}>{text.back}</button>
        <p className="story-genre">{text.book}</p>
        <h3 id="story-title" ref={heading} tabIndex={-1} lang="en">{book.title}</h3>
        <p>{text.by(book.author)}</p>
        <a className="book-source" href={book.source} target="_blank" rel="noreferrer">{text.collection}</a>
        <label className="book-chapter-selector">
          {text.chapter}
          <select value={chapter} onChange={event => setChapter(Number(event.target.value))}>
            {book.chapters.map((item, index) => <option key={item.title} value={index} lang="en">{item.title}</option>)}
          </select>
        </label>
        <section lang="en" aria-labelledby="book-chapter-title">
          <h4 id="book-chapter-title" tabIndex={-1} ref={chapterHeading}>{current.title}</h4>
          <div className="story-prose">
            {current.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        </section>
        <div className="actions">
          {chapter > 0 && <button type="button" className="secondary" onClick={() => setChapter(chapter - 1)}>{text.previous}</button>}
          {chapter < book.chapters.length - 1 && <button type="button" className="secondary" onClick={() => setChapter(chapter + 1)}>{text.next}</button>}
        </div>
      </article>
    );
  }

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
        <li>
          <button type="button" className="story-option" ref={button => {
            if (button) titles.current.set('book', button);
            else titles.current.delete('book');
          }} onClick={() => {
            lastStory.current = 'book';
            setSelected('book');
          }}>
            <strong lang="en">{book.title}</strong>
            <span className="story-genre">{text.book} · {book.author}</span>
          </button>
        </li>
      </ul>
    </section>
  );
}
