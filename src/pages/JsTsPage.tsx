import { useState, useEffect } from 'react';
import { cheatsheetModules } from '../data';
import { CodeLanguage } from '../types/cheatsheet';
import { Sidebar } from '../components/organisms/Sidebar';
import { WorkspaceHeader } from '../components/organisms/WorkspaceHeader';
import { ModuleIntroSection } from '../components/organisms/ModuleIntroSection';
import { CodeExampleCard } from '../components/organisms/CodeExampleCard';
import { ModulePagination } from '../components/molecules/ModulePagination';

const STORAGE_SAVED_KEY = 'js_ts_cheatsheet_saved_v1';
const STORAGE_LANG_KEY = 'js_ts_cheatsheet_lang_v1';

interface JsTsPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onGoHome: () => void;
}

export function JsTsPage({
  isDark,
  onToggleTheme,
  onGoHome,
}: JsTsPageProps) {
  const [activeModuleId, setActiveModuleId] = useState<string>(
    cheatsheetModules[0].id
  );
  const [activeExampleId, setActiveExampleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'saved'>('all');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [globalLang, setGlobalLang] = useState<CodeLanguage>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_LANG_KEY);
      return stored === 'js' ? 'js' : 'ts';
    } catch {
      return 'ts';
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage failures
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, globalLang);
    } catch {
      // Ignore storage failures
    }
  }, [globalLang]);

  const currentModuleIndex = cheatsheetModules.findIndex(
    (m) => m.id === activeModuleId
  );
  const activeModule =
    cheatsheetModules[currentModuleIndex] ?? cheatsheetModules[0];
  const prevModule =
    currentModuleIndex > 0 ? cheatsheetModules[currentModuleIndex - 1] : null;
  const nextModule =
    currentModuleIndex < cheatsheetModules.length - 1
      ? cheatsheetModules[currentModuleIndex + 1]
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
      <Sidebar
        modules={cheatsheetModules}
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
          sectionLabel="Cheatsheet"
          moduleBreadcrumb={`${activeModule.number}. ${activeModule.title}`}
          languageLabel="Bahasa default:"
          activeLanguage={globalLang}
          onChangeLanguage={(val) => setGlobalLang(val as CodeLanguage)}
          focusRingClass="focus-visible:ring-blue-600"
          languageOptions={[
            {
              value: 'ts',
              label: 'TypeScript',
              activeClassName:
                'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 shadow-xs',
            },
            {
              value: 'js',
              label: 'JavaScript',
              activeClassName:
                'bg-white dark:bg-slate-800 text-amber-700 dark:text-amber-300 shadow-xs',
            },
          ]}
        />

        <main className="flex-1 w-full max-w-4xl mx-auto px-5 sm:px-10 py-8 sm:py-12">
          <ModuleIntroSection
            moduleNumber={activeModule.number}
            totalModules={cheatsheetModules.length}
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
            accent="blue"
          />

          <div className="mt-10 space-y-12">
            {activeModule.examples.map((example, idx) => (
              <CodeExampleCard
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
            ariaLabel="Navigasi antar modul"
            accent="blue"
          />
        </main>
      </div>
    </div>
  );
}
