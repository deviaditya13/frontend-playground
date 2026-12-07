import React, { useState, useEffect } from 'react';
import {
  Copy,
  Check,
  Play,
  RotateCcw,
  Bookmark,
  Pencil,
  Terminal,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { CodeExample, CodeLanguage } from '../types/cheatsheet';
import { CodeHighlight } from './CodeHighlight';
import { runJavaScriptSnippet } from '../utils/runner';

interface CodeExampleCardProps {
  example: CodeExample;
  indexLabel: string;
  globalLang: CodeLanguage;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
}

export const CodeExampleCard: React.FC<CodeExampleCardProps> = ({
  example,
  indexLabel,
  globalLang,
  isSaved,
  onToggleSave,
}) => {
  const [localLang, setLocalLang] = useState<CodeLanguage>(globalLang);
  const [isEditing, setIsEditing] = useState(false);
  const [editedJs, setEditedJs] = useState(example.jsCode);
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [outputLines, setOutputLines] = useState<string[]>(example.defaultOutput);
  const [hasCustomRun, setHasCustomRun] = useState(false);
  const [runError, setRunError] = useState(false);
  const [runDuration, setRunDuration] = useState<number | null>(null);

  useEffect(() => {
    setLocalLang(globalLang);
    setIsEditing(false);
  }, [globalLang]);

  useEffect(() => {
    setEditedJs(example.jsCode);
    setOutputLines(example.defaultOutput);
    setHasCustomRun(false);
    setRunError(false);
    setRunDuration(null);
    setIsEditing(false);
  }, [example]);

  const activeCode =
    localLang === 'ts'
      ? example.tsCode
      : isEditing
        ? editedJs
        : editedJs;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard permissions
      const textarea = document.createElement('textarea');
      textarea.value = activeCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleRun = async () => {
    setIsRunning(true);
    const result = await runJavaScriptSnippet(editedJs);
    setOutputLines(result.lines);
    setRunError(result.hasError);
    setRunDuration(result.durationMs);
    setHasCustomRun(true);
    setIsRunning(false);
  };

  const handleReset = () => {
    setEditedJs(example.jsCode);
    setOutputLines(example.defaultOutput);
    setHasCustomRun(false);
    setRunError(false);
    setRunDuration(null);
    setIsEditing(false);
  };

  const handleToggleEdit = () => {
    if (!isEditing) {
      setLocalLang('js');
      setIsEditing(true);
    } else {
      setIsEditing(false);
    }
  };

  return (
    <section
      id={example.id}
      className="scroll-mt-20 pt-8 first:pt-0 border-t border-slate-200 dark:border-slate-800 first:border-t-0"
    >
      {/* Title & Save Action */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="block font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums mb-1">
            {indexLabel}
          </span>
          <h2 className="font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-white text-balance">
            {example.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(example.id)}
          aria-pressed={isSaved}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
            isSaved
              ? 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Bookmark
            className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`}
            aria-hidden="true"
          />
          <span>{isSaved ? 'Tersimpan' : 'Simpan'}</span>
        </button>
      </div>

      {/* Explanation */}
      <p className="mt-3 text-[15px] leading-7 text-slate-600 dark:text-slate-300 max-w-3xl">
        {example.explanation}
      </p>

      {/* Optional Practical Tip (hairline border, no thick left bar) */}
      {example.tip && (
        <div className="mt-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/70 px-4 py-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-white">
            Catatan:{' '}
          </span>
          {example.tip}
        </div>
      )}

      {/* Unified Code + Output Panel */}
      <div className="mt-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 overflow-hidden shadow-xs">
        {/* Code Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-3.5 py-2.5 border-b border-slate-800">
          {/* Language Tabs */}
          <div className="flex items-center gap-1 rounded-lg bg-slate-950/80 p-0.5">
            <button
              type="button"
              onClick={() => {
                setLocalLang('ts');
                setIsEditing(false);
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                localLang === 'ts'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              TypeScript
            </button>
            <button
              type="button"
              onClick={() => setLocalLang('js')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                localLang === 'js'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              JavaScript
            </button>
          </div>

          {/* Code Action Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleEdit}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                isEditing
                  ? 'bg-slate-700 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEditing ? 'Selesai Edit' : 'Edit JS'}</span>
            </button>

            {(hasCustomRun || editedJs !== example.jsCode) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleRun}
              disabled={isRunning}
              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 px-3 py-1.5 text-xs font-medium text-white transition-colors whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>{isRunning ? 'Menjalankan...' : 'Jalankan'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              aria-label="Salin kode"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-xs font-medium text-slate-100 transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span className="text-emerald-300">Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Salin</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Code Editor / Syntax Highlighted Area */}
        {isEditing ? (
          <div className="p-4">
            <textarea
              value={editedJs}
              onChange={(e) => setEditedJs(e.target.value)}
              spellCheck={false}
              rows={Math.max(6, editedJs.split('\n').length + 1)}
              aria-label={`Editor kode JavaScript untuk ${example.title}`}
              className="w-full resize-y bg-transparent font-mono text-[13px] leading-6 text-slate-100 focus:outline-none"
            />
          </div>
        ) : (
          <CodeHighlight code={activeCode} />
        )}

        {/* Output Box */}
        <div className="border-t border-slate-800 bg-slate-900/95 px-4 py-3.5">
          <div className="flex items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <Terminal className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>Output</span>
            </div>

            {hasCustomRun ? (
              <div
                className={`flex items-center gap-1.5 text-xs font-medium tabular-nums ${
                  runError ? 'text-rose-400' : 'text-emerald-400'
                }`}
              >
                {runError ? (
                  <>
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Error eksekusi</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Berhasil · {runDuration} ms</span>
                  </>
                )}
              </div>
            ) : (
              <span className="text-xs text-slate-400">
                Hasil eksekusi konsol
              </span>
            )}
          </div>

          <div className="space-y-1 font-mono text-[13px] leading-6">
            {outputLines.map((line, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-2.5 break-words ${
                  runError ? 'text-rose-300' : 'text-emerald-300'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="select-none text-slate-500 shrink-0"
                >
                  &rsaquo;
                </span>
                <span className="min-w-0 flex-1 whitespace-pre-wrap">{line}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
