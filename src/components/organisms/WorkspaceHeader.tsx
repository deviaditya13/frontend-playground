import React from 'react';
import { Menu } from 'lucide-react';

interface LanguageOption {
  value: string;
  label: string;
  activeClassName: string;
}

interface WorkspaceHeaderProps {
  onOpenMobileMenu: () => void;
  onGoHome: () => void;
  sectionLabel: string;
  moduleBreadcrumb: string;
  languageLabel: string;
  activeLanguage: string;
  languageOptions: LanguageOption[];
  onChangeLanguage: (val: string) => void;
  focusRingClass?: string;
}

export const WorkspaceHeader: React.FC<WorkspaceHeaderProps> = ({
  onOpenMobileMenu,
  onGoHome,
  sectionLabel,
  moduleBreadcrumb,
  languageLabel,
  activeLanguage,
  languageOptions,
  onChangeLanguage,
  focusRingClass = 'focus-visible:ring-blue-600',
}) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md px-4 sm:px-8 py-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Buka menu navigasi"
          className="lg:hidden flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 min-w-0"
        >
          <button
            type="button"
            onClick={onGoHome}
            className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 rounded ${focusRingClass}`}
          >
            Beranda
          </button>
          <span aria-hidden="true">/</span>
          <span className="hidden sm:inline whitespace-nowrap">
            {sectionLabel}
          </span>
          <span className="hidden sm:inline" aria-hidden="true">
            /
          </span>
          <span className="truncate font-medium text-slate-900 dark:text-slate-100">
            {moduleBreadcrumb}
          </span>
        </nav>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="hidden md:inline text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
          {languageLabel}
        </span>
        <div
          role="group"
          aria-label={languageLabel}
          className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-0.5"
        >
          {languageOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChangeLanguage(opt.value)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeLanguage === opt.value
                  ? opt.activeClassName
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
