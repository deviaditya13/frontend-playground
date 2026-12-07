import React from 'react';
import { Bookmark } from 'lucide-react';

interface BookmarkButtonProps {
  isSaved: boolean;
  onToggle: () => void;
  accent?: 'blue' | 'teal';
}

export const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  isSaved,
  onToggle,
  accent = 'blue',
}) => {
  const activeStyles =
    accent === 'teal'
      ? 'border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
      : 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300';

  const focusRing =
    accent === 'teal' ? 'focus-visible:ring-teal-600' : 'focus-visible:ring-blue-600';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isSaved}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${focusRing} ${
        isSaved
          ? activeStyles
          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
      }`}
    >
      <Bookmark
        className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`}
        aria-hidden="true"
      />
      <span>{isSaved ? 'Tersimpan' : 'Simpan'}</span>
    </button>
  );
};
