import React from 'react';

interface StyleHighlightProps {
  code: string;
}

type StyleTokenType =
  | 'comment'
  | 'string'
  | 'atrule'
  | 'variable'
  | 'selector'
  | 'property'
  | 'number'
  | 'color'
  | 'plain';

interface StyleToken {
  type: StyleTokenType;
  value: string;
}

function tokenizeStyleLine(line: string): StyleToken[] {
  const tokens: StyleToken[] = [];
  let i = 0;
  const trimmed = line.trim();
  const hasColon = trimmed.includes(':') && !trimmed.startsWith('@') && !trimmed.startsWith('.');
  const colonIdx = line.indexOf(':');

  while (i < line.length) {
    // Single-line SCSS comment
    if (line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }

    // Inline CSS block comment /* ... */
    if (line[i] === '/' && line[i + 1] === '*') {
      const end = line.indexOf('*/', i + 2);
      const sliceEnd = end === -1 ? line.length : end + 2;
      tokens.push({ type: 'comment', value: line.slice(i, sliceEnd) });
      i = sliceEnd;
      continue;
    }

    // String literals
    if (line[i] === "'" || line[i] === '"') {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j++;
          break;
        }
        j++;
      }
      tokens.push({ type: 'string', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // @rules (@mixin, @include, @media, @use, @each, @keyframes, etc.)
    if (line[i] === '@') {
      let j = i + 1;
      while (j < line.length && /[a-zA-Z0-9_-]/.test(line[j])) j++;
      tokens.push({ type: 'atrule', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // SCSS $variables or CSS --custom-properties
    if (
      line[i] === '$' ||
      (line[i] === '-' && line[i + 1] === '-' && /[a-zA-Z]/.test(line[i + 2] ?? ''))
    ) {
      let j = i + (line[i] === '$' ? 1 : 2);
      while (j < line.length && /[a-zA-Z0-9_-]/.test(line[j])) j++;
      tokens.push({ type: 'variable', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Hex colors (#2563eb)
    if (line[i] === '#' && /[0-9a-fA-F]/.test(line[i + 1] ?? '')) {
      let j = i + 1;
      while (j < line.length && /[0-9a-fA-F]/.test(line[j])) j++;
      tokens.push({ type: 'color', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Selectors (.class, %placeholder, &:hover)
    if (
      (line[i] === '.' || line[i] === '%' || line[i] === '&') &&
      (i === 0 || /\s|,|\(|>/.test(line[i - 1]))
    ) {
      let j = i + 1;
      while (j < line.length && /[a-zA-Z0-9_:-]/.test(line[j])) j++;
      tokens.push({ type: 'selector', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Numbers with optional units (16px, 1.5rem, 100%, 160ms)
    if (/\d/.test(line[i]) && (i === 0 || !/[a-zA-Z_-]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[\d.]/.test(line[j])) j++;
      while (j < line.length && /[a-zA-Z%]/.test(line[j])) j++;
      tokens.push({ type: 'number', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Property name before colon
    if (hasColon && i < colonIdx && /[a-zA-Z-]/.test(line[i])) {
      let j = i;
      while (j < colonIdx && /[a-zA-Z0-9_-]/.test(line[j])) j++;
      tokens.push({ type: 'property', value: line.slice(i, j) });
      i = j;
      continue;
    }

    tokens.push({ type: 'plain', value: line[i] });
    i++;
  }

  return tokens;
}

const TOKEN_CLASSES: Record<StyleTokenType, string> = {
  comment: 'text-slate-400 italic',
  string: 'text-emerald-300',
  atrule: 'text-sky-400 font-medium',
  variable: 'text-amber-300',
  selector: 'text-teal-300 font-medium',
  property: 'text-indigo-300',
  number: 'text-orange-300',
  color: 'text-emerald-300',
  plain: 'text-slate-100',
};

export const StyleHighlight: React.FC<StyleHighlightProps> = ({ code }) => {
  const lines = code.split('\n');

  return (
    <pre className="overflow-x-auto px-4 py-4 text-[13px] leading-6 text-slate-100">
      <code>
        {lines.map((line, lineIdx) => {
          const tokens = tokenizeStyleLine(line);
          return (
            <div key={lineIdx} className="flex">
              <span
                aria-hidden="true"
                className="mr-4 w-6 shrink-0 select-none text-right text-xs leading-6 text-slate-500 tabular-nums"
              >
                {lineIdx + 1}
              </span>
              <span className="min-w-0 flex-1 whitespace-pre">
                {tokens.length === 0 ? (
                  '\u00A0'
                ) : (
                  tokens.map((token, tokenIdx) => (
                    <span key={tokenIdx} className={TOKEN_CLASSES[token.type]}>
                      {token.value}
                    </span>
                  ))
                )}
              </span>
            </div>
          );
        })}
      </code>
    </pre>
  );
};
