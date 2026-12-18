import { listeningGroups } from './listening';
import { additionalReadingGroups } from './reading-forms';
import { readingGroups } from './reading';

type Item = { prompt: string; answer: string; distractors: string[] };
export type SourceGroup = { source: string; items: Item[] };
export type Comprehension = 'listening' | 'reading';
export const limits = { listening: 40, reading: 60 };
export const tefTestCount = 5;

export const practiceBands = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;
export const bandThreshold = 6;
export const bandSize = 8;
const listeningOrder = [0, 8, 1, 3, 2, 5, 4, 7, 6, 9];
const firstReadingOrder = [0, 2, 1, 3, 4, 5, 6, 8, 7, 9];

export function getTefQuestions(section: Comprehension, version: number) {
  const listeningGroupsForForm = section === 'listening' ? listeningGroups(version) : [];
  const groups = section === 'listening'
    ? listeningOrder.map(index => listeningGroupsForForm[index])
    : version === 0 ? firstReadingOrder.map(index => readingGroups[index]) : additionalReadingGroups(version - 1);
  return groups.flatMap(({ source, items }, group) => items.map(({ prompt, answer, distractors }, index) => {
    const choices = [...distractors];
    const correct = (group * 7 + index * (group % 2 ? 3 : 1) + version) % 4;
    choices.splice(correct, 0, answer);
    return { source, group, prompt, choices, correct, band: practiceBands[Math.floor(group / 2)] };
  }));
}

export type TefQuestion = ReturnType<typeof getTefQuestions>[number];
