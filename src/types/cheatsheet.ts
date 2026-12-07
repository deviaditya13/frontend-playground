export type CodeLanguage = 'ts' | 'js';

export interface CodeExample {
  id: string;
  title: string;
  explanation: string;
  tip?: string;
  tsCode: string;
  jsCode: string;
  defaultOutput: string[];
}

export interface CheatsheetModule {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  keyPoints: string[];
  examples: CodeExample[];
}
