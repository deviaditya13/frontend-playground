import React, { useState, useEffect } from 'react';
import { RotateCcw, Pencil, Play } from 'lucide-react';
import { StyleExample, StyleLanguage } from '../../types/styleCheatsheet';
import { StyleHighlight } from '../atoms/StyleHighlight';
import { CopyButton } from '../atoms/CopyButton';
import { BookmarkButton } from '../atoms/BookmarkButton';
import { VisualPreviewBox } from '../molecules/VisualPreviewBox';

interface CssExampleCardProps {
  example: StyleExample;
  indexLabel: string;
  globalLang: StyleLanguage;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
}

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

        <BookmarkButton
          isSaved={isSaved}
          onToggle={() => onToggleSave(example.id)}
          accent="teal"
        />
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
        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-3.5 py-2.5 border-b border-slate-800">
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
              onClick={() => setLocalLang('css')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                localLang === 'css'
                  ? 'bg-teal-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              CSS
            </button>
          </div>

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

            <CopyButton textToCopy={activeCode} />
          </div>
        </div>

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

        <VisualPreviewBox
          html={example.previewHtml}
          css={appliedCss}
          isModified={isModified}
        />
      </div>
    </section>
  );
};
