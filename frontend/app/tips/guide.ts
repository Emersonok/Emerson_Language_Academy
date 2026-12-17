export type Rule = {
  title: string;
  explanation: string;
  examples: string[];
};

export type Guide = {
  title: string;
  rules: Rule[];
  commonMistake: [incorrect: string, corrected: string];
};

export function rule(title: string, explanation: string, ...examples: string[]): Rule {
  return { title, explanation, examples };
}
