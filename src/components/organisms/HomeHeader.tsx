import React from 'react';
import { ThemeToggleButton } from '../atoms/ThemeToggleButton';

export type AppView = 'home' | 'js-ts' | 'css-scss';

interface HomeHeaderProps {
  onNavigate: (view: AppView) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const HomeHeader: React.FC<HomeHeaderProps> = ({
  onNavigate,
  isDark,
  onToggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 sm:px-8 py-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          Frontend Playground
        </button>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <a
            href="#jalur-belajar"
            className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Jalur Belajar
          </a>
          <button
            type="button"
            onClick={() => onNavigate('js-ts')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Belajar JS/TS
          </button>
          <button
            type="button"
            onClick={() => onNavigate('css-scss')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Belajar CSS/SCSS
          </button>
          <a
            href="#cara-pakai"
            className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Fitur
          </a>
        </nav>

        <ThemeToggleButton
          isDark={isDark}
          onToggle={onToggleTheme}
          className="px-3.5 py-2"
        />
      </div>
    </header>
  );
};
