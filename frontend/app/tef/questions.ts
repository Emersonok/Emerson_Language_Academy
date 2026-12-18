import { listeningGroups } from './listening';
import { readingGroups } from './reading';

type Item = { prompt: string; answer: string; distractors: string[] };
export type SourceGroup = { source: string; items: Item[] };
export type Comprehension = 'listening' | 'reading';
export const limits = { listening: 40, reading: 60 };
export const listeningTestCount = 5;

export function getTefQuestions(section: Comprehension, version: number) {
  const groups = section === 'listening' ? listeningGroups(version) : readingGroups;
  return groups.flatMap(({ source, items }, group) => items.map(({ prompt, answer, distractors }, index) => {
    const choices = [...distractors];
    const correct = (group * 7 + index * (group % 2 ? 3 : 1) + version) % 4;
    choices.splice(correct, 0, answer);
    return { source, group, prompt, choices, correct };
  }));
}
