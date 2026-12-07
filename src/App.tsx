import { useState, useEffect } from 'react';
import { HomePage, AppView } from './components/HomePage';
import { JsTsWorkspace } from './components/JsTsWorkspace';
import { CssScssWorkspace } from './components/CssScssWorkspace';

const STORAGE_THEME_KEY = 'js_ts_cheatsheet_theme_v1';

function getViewFromHash(): AppView {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '');
  if (hash === 'js-ts') return 'js-ts';
  if (hash === 'css-scss') return 'css-scss';
  return 'home';
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>(getViewFromHash);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_THEME_KEY);
      if (stored === 'dark') return true;
      if (stored === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentView(getViewFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (view: AppView) => {
    setCurrentView(view);
    const nextHash = view === 'home' ? '#home' : `#${view}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentView === 'js-ts') {
    return (
      <JsTsWorkspace
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onGoHome={() => navigateTo('home')}
      />
    );
  }

  if (currentView === 'css-scss') {
    return (
      <CssScssWorkspace
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onGoHome={() => navigateTo('home')}
      />
    );
  }

  return (
    <HomePage
      onNavigate={navigateTo}
      isDark={isDark}
      onToggleTheme={() => setIsDark((prev) => !prev)}
    />
  );
}
