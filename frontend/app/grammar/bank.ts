export const levels = ['A1', 'A1-A2', 'A1-B1', 'A1-B2', 'A1-C1', 'A1-C2'] as const;
export type Level = typeof levels[number];
export type Question = { prompt: string; answer: string };

export function series(pattern: string, answer: string, examples: string): Question[] {
  return examples.split('|').map(example => ({
    prompt: pattern.replace('{}', example.trim()),
    answer,
  }));
}

export function mix(...groups: Question[][]): Question[] {
  return groups[0].flatMap((_, index) => groups.map(group => group[index]));
}
