import { useState, useEffect } from 'react';
import { cssCheatsheetModules } from '../data/css';
import { StyleLanguage } from '../types/styleCheatsheet';
import { CssSidebar } from '../components/organisms/CssSidebar';
import { WorkspaceHeader } from '../components/organisms/WorkspaceHeader';
import { ModuleIntroSection } from '../components/organisms/ModuleIntroSection';
import { CssExampleCard } from '../components/organisms/CssExampleCard';
import { ModulePagination } from '../components/molecules/ModulePagination';

const STORAGE_CSS_SAVED_KEY = 'css_scss_cheatsheet_saved_v1';
const STORAGE_CSS_LANG_KEY = 'css_scss_cheatsheet_lang_v1';

interface CssScssPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onGoHome: () => void;
}

export function CssScssPage({
  isDark,
  onToggleTheme,
  onGoHome,
}: CssScssPageProps) {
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
        <WorkspaceHeader
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onGoHome={onGoHome}
          sectionLabel="CSS & SCSS"
          moduleBreadcrumb={`${activeModule.number}. ${activeModule.title}`}
          languageLabel="Sintaks default:"
          activeLanguage={globalLang}
          onChangeLanguage={(val) => setGlobalLang(val as StyleLanguage)}
          focusRingClass="focus-visible:ring-teal-600"
          languageOptions={[
            {
              value: 'scss',
              label: 'SCSS',
              activeClassName:
                'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs',
            },
            {
              value: 'css',
              label: 'CSS',
              activeClassName:
                'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 shadow-xs',
            },
          ]}
        />

        <main className="flex-1 w-full max-w-4xl mx-auto px-5 sm:px-10 py-8 sm:py-12">
          <ModuleIntroSection
            moduleNumber={activeModule.number}
            totalModules={cssCheatsheetModules.length}
            exampleCount={activeModule.examples.length}
            title={activeModule.title}
            summary={activeModule.summary}
            keyPoints={activeModule.keyPoints}
            subtopics={activeModule.examples.map((ex) => ({
              id: ex.id,
              title: ex.title,
            }))}
            onSelectSubtopic={(exId) =>
              handleSelectModule(activeModule.id, exId)
            }
            accent="teal"
          />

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

          <ModulePagination
            prevModule={prevModule}
            nextModule={nextModule}
            onSelectModule={(modId) => handleSelectModule(modId)}
            ariaLabel="Navigasi antar modul CSS dan SCSS"
            accent="teal"
          />
        </main>
      </div>
    </div>
  );
}
