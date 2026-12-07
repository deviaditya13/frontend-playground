import React from 'react';
import { AppView } from './HomeHeader';

interface HomeFooterProps {
  onNavigate: (view: AppView) => void;
}

export const HomeFooter: React.FC<HomeFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8 py-5 text-xs text-slate-500 dark:text-slate-400">
        <span>
          Frontend Playground &middot; Cheatsheet Interaktif JS/TS &amp;
          CSS/SCSS
        </span>
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => onNavigate('js-ts')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            JS / TS
          </button>
          <button
            type="button"
            onClick={() => onNavigate('css-scss')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            CSS / SCSS
          </button>
        </div>
      </div>
    </footer>
  );
};
