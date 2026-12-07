import React from 'react';

interface CodeHighlightProps {
  code: string;
}

type TokenType =
  | 'comment'
  | 'string'
  | 'keyword'
  | 'builtin'
  | 'number'
  | 'function'
  | 'operator'
  | 'plain';

interface Token {
  type: TokenType;
  value: string;
}

const KEYWORDS = new Set([
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'switch',
  'case',
  'default',
  'break',
  'continue',
  'for',
  'while',
  'do',
  'of',
  'in',
  'async',
  'await',
  'try',
  'catch',
  'finally',
  'throw',
  'new',
  'typeof',
  'instanceof',
  'interface',
  'type',
  'as',
  'import',
  'export',
  'from',
  'true',
  'false',
  'null',
  'undefined',
  'void',
]);

const BUILTINS = new Set([
  'string',
  'number',
  'boolean',
  'Promise',
  'Record',
  'Omit',
  'Pick',
  'Set',
  'Map',
  'Array',
  'Object',
  'Math',
  'Number',
  'String',
  'Boolean',
  'JSON',
  'Intl',
  'Error',
  'console',
  'fetch',
  'setTimeout',
  'parseInt',
  'parseFloat',
  'encodeURIComponent',
]);

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    // Line comment
    if (line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }

    // String literals ('...', "...", `...`)
    if (line[i] === "'" || line[i] === '"' || line[i] === '`') {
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

    // Numbers
    if (/\d/.test(line[i]) && (i === 0 || !/[a-zA-Z0-9_$]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[\d._]/.test(line[j])) {
        j++;
      }
      tokens.push({ type: 'number', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers & keywords
    if (/[a-zA-Z_$]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[a-zA-Z0-9_$]/.test(line[j])) {
        j++;
      }
      const word = line.slice(i, j);
      if (KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', value: word });
      } else if (BUILTINS.has(word)) {
        tokens.push({ type: 'builtin', value: word });
      } else if (line[j] === '(') {
        tokens.push({ type: 'function', value: word });
      } else {
        tokens.push({ type: 'plain', value: word });
      }
      i = j;
      continue;
    }

    // Multi-char operators
    const threeChar = line.slice(i, i + 3);
    const twoChar = line.slice(i, i + 2);
    if (threeChar === '===' || threeChar === '!==' || threeChar === '...') {
      tokens.push({ type: 'operator', value: threeChar });
      i += 3;
      continue;
    }
    if (
      twoChar === '=>' ||
      twoChar === '??' ||
      twoChar === '?.' ||
      twoChar === '&&' ||
      twoChar === '||' ||
      twoChar === '>=' ||
      twoChar === '<=' ||
      twoChar === '+=' ||
      twoChar === '-=' ||
      twoChar === '**'
    ) {
      tokens.push({ type: 'operator', value: twoChar });
      i += 2;
      continue;
    }

    tokens.push({ type: 'plain', value: line[i] });
    i++;
  }

  return tokens;
}

const TOKEN_CLASSES: Record<TokenType, string> = {
  comment: 'text-slate-400 italic',
  string: 'text-emerald-300',
  keyword: 'text-sky-400 font-medium',
  builtin: 'text-amber-300',
  number: 'text-orange-300',
  function: 'text-indigo-300',
  operator: 'text-cyan-300',
  plain: 'text-slate-100',
};

export const CodeHighlight: React.FC<CodeHighlightProps> = ({ code }) => {
  const lines = code.split('\n');

  return (
    <pre className="overflow-x-auto px-4 py-4 text-[13px] leading-6 text-slate-100">
      <code>
        {lines.map((line, lineIdx) => {
          const tokens = tokenizeLine(line);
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
