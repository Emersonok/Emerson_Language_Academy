import { useEffect, useRef, useState } from 'react';
import type { StudentLanguage } from '../student-space';
import { topics, type Topic } from './topics';

const copy = {
  en: {
    choose: 'Choose a conversation topic',
    back: 'All conversation topics',
    count: (total: number) => `${total} questions`,
    job: 'Take turns as interviewer and candidate. Invent a role, or use a real one you’d like to practise for.',
    tv: 'Take turns as host and guest. The guest can speak about a real project, a hobby, or an invented role.',
  },
  fr: {
    choose: 'Choisissez un sujet de conversation',
    back: 'Tous les sujets de conversation',
    count: (total: number) => `${total} questions`,
    job: 'Jouez tour à tour le rôle du recruteur et du candidat. Imaginez un poste ou choisissez-en un qui vous intéresse.',
    tv: 'Jouez tour à tour le rôle de la personne qui présente l’émission et de celle qui est invitée. Parlez d’un projet, d’un loisir ou d’un rôle inventé.',
  },
};

export default function InteractionLibrary({ language }: { language: StudentLanguage }) {
  const [selected, setSelected] = useState<Topic | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lastTopic = useRef<Topic | null>(null);
  const buttons = useRef(new Map<Topic, HTMLButtonElement>());
  const text = copy[language];

  useEffect(() => {
    if (selected) heading.current?.focus();
    else if (lastTopic.current) buttons.current.get(lastTopic.current)?.focus();
  }, [selected]);

  if (selected) {
    return (
      <section className="conversation-topic" aria-labelledby="conversation-topic-title">
        <button className="secondary" type="button" onClick={() => setSelected(null)}>{text.back}</button>
        <h3 id="conversation-topic-title" ref={heading} tabIndex={-1}>{selected.title[language]}</h3>
        {selected.role && <p>{text[selected.role]}</p>}
        <ol className="conversation-questions">
          {selected.questions.map(question => <li key={question.en}>{question[language]}</li>)}
        </ol>
      </section>
    );
  }

  return (
    <section aria-labelledby="conversation-library-title">
      <h3 id="conversation-library-title">{text.choose}</h3>
      <div className="conversation-grid">
        {topics.map(topic => (
          <button key={topic.title.en} type="button" className="secondary" ref={button => {
            if (button) buttons.current.set(topic, button);
            else buttons.current.delete(topic);
          }} onClick={() => {
            lastTopic.current = topic;
            setSelected(topic);
          }}>
            <strong>{topic.title[language]}</strong>
            <span>{text.count(topic.questions.length)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
