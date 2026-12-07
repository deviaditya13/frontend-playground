export type StyleLanguage = 'scss' | 'css';

export interface StyleExample {
  id: string;
  title: string;
  explanation: string;
  tip?: string;
  scssCode: string;
  cssCode: string;
  previewHtml: string;
  /** CSS rules scoped under `.preview-stage` for live rendering */
  previewCss: string;
}

export interface StyleModule {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  keyPoints: string[];
  examples: StyleExample[];
}
