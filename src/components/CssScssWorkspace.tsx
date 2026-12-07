import { useState, useEffect } from 'react';
import { Menu, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { cssCheatsheetModules } from '../data/css';
import { StyleLanguage } from '../types/styleCheatsheet';
import { CssSidebar } from './CssSidebar';
import { CssExampleCard } from './CssExampleCard';

const STORAGE_CSS_SAVED_KEY = 'css_scss_cheatsheet_saved_v1';
const STORAGE_CSS_LANG_KEY = 'css_scss_cheatsheet_lang_v1';

interface CssScssWorkspaceProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onGoHome: () => void;
}

export function CssScssWorkspace({
  isDark,
  onToggleTheme,
  onGoHome,
}: CssScssWorkspaceProps) {
  const [activeModuleId, setActiveModuleId] = useState<string>(
    cssCheatsheetModules[0].id
  );
  const [activeExampleId, setActiveExampleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'saved'>('all');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [globalLang, setGlobalLang] = useState<StyleLanguage>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_CSS_LANG_KEY);
      return stored === 'css' ? 'css' : 'scss';
    } catch {
      return 'scss';
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CSS_SAVED_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CSS_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage failures
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CSS_LANG_KEY, globalLang);
    } catch {
      // Ignore storage failures
    }
  }, [globalLang]);

  const currentModuleIndex = cssCheatsheetModules.findIndex(
    (m) => m.id === activeModuleId
  );
  const activeModule =
    cssCheatsheetModules[currentModuleIndex] ?? cssCheatsheetModules[0];
  const prevModule =
    currentModuleIndex > 0
      ? cssCheatsheetModules[currentModuleIndex - 1]
      : null;
  const nextModule =
    currentModuleIndex < cssCheatsheetModules.length - 1
      ? cssCheatsheetModules[currentModuleIndex + 1]
      : null;

  const handleSelectModule = (moduleId: string, exampleId?: string) => {
    setActiveModuleId(moduleId);
    setActiveExampleId(exampleId ?? null);
    setIsMobileMenuOpen(false);

    if (exampleId) {
      window.setTimeout(() => {
        const target = document.getElementById(exampleId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleSave = (exampleId: string) => {
    setSavedIds((prev) =>
      prev.includes(exampleId)
        ? prev.filter((id) => id !== exampleId)
        : [...prev, exampleId]
    );
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <CssSidebar
        modules={cssCheatsheetModules}
        activeModuleId={activeModule.id}
        activeExampleId={activeExampleId}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filterMode={filterMode}
        onFilterModeChange={setFilterMode}
        savedIds={savedIds}
        onSelectModule={handleSelectModule}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md px-4 sm:px-8 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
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
                className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
              >
                Beranda
              </button>
              <span aria-hidden="true">/</span>
              <span className="hidden sm:inline whitespace-nowrap">
                CSS & SCSS
              </span>
              <span className="hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="truncate font-medium text-slate-900 dark:text-slate-100">
                {activeModule.number}. {activeModule.title}
              </span>
            </nav>
          </div>

          {/* Global Default Language Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:inline text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
              Sintaks default:
            </span>
            <div
              role="group"
              aria-label="Pilih sintaks gaya default"
              className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-0.5"
            >
              <button
                type="button"
                onClick={() => setGlobalLang('scss')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  globalLang === 'scss'
                    ? 'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                SCSS
              </button>
              <button
                type="button"
                onClick={() => setGlobalLang('css')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  globalLang === 'css'
                    ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                CSS
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="flex-1 w-full max-w-4xl mx-auto px-5 sm:px-10 py-8 sm:py-12">
          {/* Module Header */}
          <div className="pb-8 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              <span>
                Modul {activeModule.number} dari {cssCheatsheetModules.length}
              </span>
              <span aria-hidden="true">&middot;</span>
              <span>{activeModule.examples.length} Contoh Praktis</span>
            </div>

            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {activeModule.title}
            </h1>

            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300 max-w-3xl">
              {activeModule.summary}
            </p>

            {/* Key Takeaways Box */}
            <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                Ringkasan Poin Kunci
              </h2>
              <ul className="space-y-2.5">
                {activeModule.keyPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-6 text-slate-600 dark:text-slate-300"
                  >
                    <Check
                      className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Subtopic Links */}
            <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Daftar subtopik:
              </span>
              {activeModule.examples.map((ex, idx) => (
                <span key={ex.id} className="inline-flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectModule(activeModule.id, ex.id)}
                    className="text-left text-teal-700 dark:text-teal-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
                  >
                    {ex.title}
                  </button>
                  {idx < activeModule.examples.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="text-slate-300 dark:text-slate-700"
                    >
                      &middot;
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Examples Stack */}
          <div className="mt-10 space-y-12">
            {activeModule.examples.map((example, idx) => (
              <CssExampleCard
                key={example.id}
                example={example}
                indexLabel={`Contoh ${activeModule.number}.${idx + 1}`}
                globalLang={globalLang}
                isSaved={savedIds.includes(example.id)}
                onToggleSave={handleToggleSave}
              />
            ))}
          </div>

          {/* Bottom Module Pagination */}
          <nav
            aria-label="Navigasi antar modul CSS dan SCSS"
            className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {prevModule ? (
              <button
                type="button"
                onClick={() => handleSelectModule(prevModule.id)}
                className="group flex flex-col items-start rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 text-left hover:border-teal-300 dark:hover:border-teal-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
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
                onClick={() => handleSelectModule(nextModule.id)}
                className="group flex flex-col items-end rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 text-right hover:border-teal-300 dark:hover:border-teal-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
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
        </main>
      </div>
    </div>
  );
}
