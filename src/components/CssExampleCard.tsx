import React, { useState, useEffect, useRef } from 'react';
import {
  Copy,
  Check,
  RotateCcw,
  Bookmark,
  Pencil,
  Eye,
  Play,
} from 'lucide-react';
import { StyleExample, StyleLanguage } from '../types/styleCheatsheet';
import { StyleHighlight } from './StyleHighlight';

interface CssExampleCardProps {
  example: StyleExample;
  indexLabel: string;
  globalLang: StyleLanguage;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
}

const ScopedVisualPreview: React.FC<{ html: string; css: string }> = ({
  html,
  css,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
      <style>
        *, *::before, *::after { box-sizing: border-box; }
        :host {
          display: block;
          font-family: "DM Sans", ui-sans-serif, system-ui, sans-serif;
          line-height: 1.5;
        }
        ${css}
      </style>
      ${html}
    `;
  }, [html, css]);

  return <div ref={hostRef} className="w-full" />;
};

export const CssExampleCard: React.FC<CssExampleCardProps> = ({
  example,
  indexLabel,
  globalLang,
  isSaved,
  onToggleSave,
}) => {
  const [localLang, setLocalLang] = useState<StyleLanguage>(globalLang);
  const [isEditing, setIsEditing] = useState(false);
  const [editedCss, setEditedCss] = useState(example.previewCss);
  const [appliedCss, setAppliedCss] = useState(example.previewCss);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLocalLang(globalLang);
    setIsEditing(false);
  }, [globalLang]);

  useEffect(() => {
    setEditedCss(example.previewCss);
    setAppliedCss(example.previewCss);
    setIsEditing(false);
  }, [example]);

  const isModified =
    editedCss !== example.previewCss || appliedCss !== example.previewCss;

  const activeCode =
    localLang === 'scss'
      ? example.scssCode
      : isEditing || isModified
        ? editedCss
        : example.cssCode;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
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

  const handleApplyCss = () => {
    setAppliedCss(editedCss);
  };

  const handleReset = () => {
    setEditedCss(example.previewCss);
    setAppliedCss(example.previewCss);
    setIsEditing(false);
  };

  const handleToggleEdit = () => {
    if (!isEditing) {
      setLocalLang('css');
      setIsEditing(true);
    } else {
      setAppliedCss(editedCss);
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
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
            isSaved
              ? 'border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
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

      {/* Optional Tip */}
      {example.tip && (
        <div className="mt-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/70 px-4 py-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-white">
            Catatan:{' '}
          </span>
          {example.tip}
        </div>
      )}

      {/* Unified Code + Visual Output Panel */}
      <div className="mt-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 overflow-hidden shadow-xs">
        {/* Code Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-3.5 py-2.5 border-b border-slate-800">
          {/* SCSS / CSS Switcher */}
          <div className="flex items-center gap-1 rounded-lg bg-slate-950/80 p-0.5">
            <button
              type="button"
              onClick={() => {
                setLocalLang('scss');
                setIsEditing(false);
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                localLang === 'scss'
                  ? 'bg-teal-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              SCSS
            </button>
            <button
              type="button"
              onClick={() => {
                setLocalLang('css');
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                localLang === 'css'
                  ? 'bg-teal-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              CSS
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
              <span>{isEditing ? 'Selesai Edit' : 'Edit CSS'}</span>
            </button>

            {isModified && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}

            {isEditing && (
              <button
                type="button"
                onClick={handleApplyCss}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-medium text-white transition-colors whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Terapkan</span>
              </button>
            )}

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

        {/* Code Display or Editor */}
        {isEditing ? (
          <div className="p-4">
            <textarea
              value={editedCss}
              onChange={(e) => {
                setEditedCss(e.target.value);
                setAppliedCss(e.target.value);
              }}
              spellCheck={false}
              rows={Math.max(6, editedCss.split('\n').length + 1)}
              aria-label={`Editor CSS untuk ${example.title}`}
              className="w-full resize-y bg-transparent font-mono text-[13px] leading-6 text-slate-100 focus:outline-none"
            />
          </div>
        ) : (
          <StyleHighlight
            code={localLang === 'scss' ? example.scssCode : example.cssCode}
          />
        )}

        {/* Live Visual Preview Output Box */}
        <div className="border-t border-slate-800 bg-slate-100 dark:bg-slate-900/95">
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <Eye className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <span>Output Pratinjau Visual</span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {isModified ? 'Gaya diperbarui langsung' : 'Hasil render CSS'}
            </span>
          </div>

          <div className="p-5 bg-white dark:bg-slate-200/95">
            <ScopedVisualPreview html={example.previewHtml} css={appliedCss} />
          </div>
        </div>
      </div>
    </section>
  );
};
