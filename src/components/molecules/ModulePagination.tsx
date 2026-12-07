import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface ModuleNavItem {
  id: string;
  number: string;
  shortTitle: string;
}

interface ModulePaginationProps {
  prevModule: ModuleNavItem | null;
  nextModule: ModuleNavItem | null;
  onSelectModule: (moduleId: string) => void;
  ariaLabel: string;
  accent?: 'blue' | 'teal';
}

export const ModulePagination: React.FC<ModulePaginationProps> = ({
  prevModule,
  nextModule,
  onSelectModule,
  ariaLabel,
  accent = 'blue',
}) => {
  const hoverBorder =
    accent === 'teal'
      ? 'hover:border-teal-300 dark:hover:border-teal-700 focus-visible:ring-teal-600'
      : 'hover:border-blue-300 dark:hover:border-blue-700 focus-visible:ring-blue-600';

  return (
    <nav
      aria-label={ariaLabel}
      className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      {prevModule ? (
        <button
          type="button"
          onClick={() => onSelectModule(prevModule.id)}
          className={`group flex flex-col items-start rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 ${hoverBorder}`}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Modul Sebelumnya</span>
          </span>
          <span className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">
            {prevModule.number}. {prevModule.shortTitle}
          </span>
        </button>
      ) : (
        <div />
      )}

      {nextModule && (
        <button
          type="button"
          onClick={() => onSelectModule(nextModule.id)}
          className={`group flex flex-col items-end rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 text-right transition-colors focus-visible:outline-none focus-visible:ring-2 ${hoverBorder}`}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Modul Berikutnya</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <span className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">
            {nextModule.number}. {nextModule.shortTitle}
          </span>
        </button>
      )}
    </nav>
  );
};
