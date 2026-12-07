import React from 'react';
import { X, Bookmark, Layers } from 'lucide-react';
import { StyleModule } from '../../types/styleCheatsheet';
import { ThemeToggleButton } from '../atoms/ThemeToggleButton';
import { SearchInput } from '../molecules/SearchInput';

interface CssSidebarProps {
  modules: StyleModule[];
  activeModuleId: string;
  activeExampleId: string | null;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  filterMode: 'all' | 'saved';
  onFilterModeChange: (mode: 'all' | 'saved') => void;
  savedIds: string[];
  onSelectModule: (moduleId: string, exampleId?: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const CssSidebar: React.FC<CssSidebarProps> = ({
  modules,
  activeModuleId,
  activeExampleId,
  searchQuery,
  onSearchChange,
  filterMode,
  onFilterModeChange,
  savedIds,
  onSelectModule,
  isDark,
  onToggleTheme,
  isOpenMobile,
  onCloseMobile,
}) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const totalExamplesCount = modules.reduce(
    (sum, mod) => sum + mod.examples.length,
    0
  );

  const filteredModules = modules
    .map((mod) => {
      const matchingExamples = mod.examples.filter((ex) => {
        const matchesSaved =
          filterMode === 'all' || savedIds.includes(ex.id);
        if (!matchesSaved) return false;
        if (!normalizedQuery) return true;

        return (
          mod.title.toLowerCase().includes(normalizedQuery) ||
          mod.summary.toLowerCase().includes(normalizedQuery) ||
          ex.title.toLowerCase().includes(normalizedQuery) ||
          ex.explanation.toLowerCase().includes(normalizedQuery) ||
          ex.scssCode.toLowerCase().includes(normalizedQuery) ||
          ex.cssCode.toLowerCase().includes(normalizedQuery)
        );
      });

      const moduleHeaderMatch =
        filterMode === 'all' &&
        normalizedQuery !== '' &&
        (mod.title.toLowerCase().includes(normalizedQuery) ||
          mod.summary.toLowerCase().includes(normalizedQuery));

      return {
        module: mod,
        matchingExamples: moduleHeaderMatch ? mod.examples : matchingExamples,
        visible:
          filterMode === 'saved'
            ? matchingExamples.length > 0
            : normalizedQuery === ''
              ? true
              : matchingExamples.length > 0 || moduleHeaderMatch,
      };
    })
    .filter((entry) => entry.visible);

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onSelectModule(modules[0].id)}
          className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-md"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-600 text-white">
            <Layers className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
            Belajar CSS/SCSS
          </span>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Tutup navigasi"
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Search & Filter Controls */}
      <div className="px-4 pt-4 pb-3 space-y-3 border-b border-slate-200 dark:border-slate-800">
        <SearchInput
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Cari properti atau SCSS..."
          ariaLabel="Cari properti atau SCSS"
          accent="teal"
        />

        <div
          role="tablist"
          aria-label="Filter modul CSS dan SCSS"
          className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filterMode === 'all'}
            onClick={() => onFilterModeChange('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              filterMode === 'all'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Semua ({modules.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filterMode === 'saved'}
            onClick={() => onFilterModeChange('saved')}
            className={`flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              filterMode === 'saved'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tersimpan ({savedIds.length})</span>
          </button>
        </div>
      </div>

      {/* Navigation List */}
      <nav
        aria-label="Daftar modul CSS dan SCSS"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-1"
      >
        {filteredModules.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {filterMode === 'saved'
                ? 'Belum ada contoh tersimpan'
                : 'Topik tidak ditemukan'}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {filterMode === 'saved'
                ? 'Klik tombol Simpan pada kotak contoh kode untuk menandainya di sini.'
                : 'Coba kata kunci lain seperti grid, flexbox, mixin, atau @each.'}
            </p>
            {filterMode === 'saved' && (
              <button
                type="button"
                onClick={() => onFilterModeChange('all')}
                className="mt-4 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Lihat Semua Modul
              </button>
            )}
          </div>
        ) : (
          filteredModules.map(({ module: mod, matchingExamples }) => {
            const isActiveModule = mod.id === activeModuleId;
            const showSubItems =
              isActiveModule || normalizedQuery !== '' || filterMode === 'saved';

            return (
              <div key={mod.id} className="space-y-0.5">
                <button
                  type="button"
                  onClick={() => onSelectModule(mod.id)}
                  className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                    isActiveModule
                      ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 font-medium'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      isActiveModule
                        ? 'text-teal-600 dark:text-teal-400'
                        : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                    }`}
                  >
                    {mod.number}
                  </span>
                  <span className="min-w-0 flex-1 truncate">
                    {mod.shortTitle}
                  </span>
                </button>

                {showSubItems && matchingExamples.length > 0 && (
                  <div className="ml-7 py-1 space-y-0.5">
                    {matchingExamples.map((ex) => {
                      const isCurrentEx =
                        isActiveModule && activeExampleId === ex.id;
                      return (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={() => onSelectModule(mod.id, ex.id)}
                          className={`block w-full truncate rounded-md px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                            isCurrentEx
                              ? 'text-teal-700 dark:text-teal-300 font-medium bg-teal-50/70 dark:bg-teal-950/30'
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-slate-800/40'
                          }`}
                        >
                          {ex.title}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </nav>

      {/* Bottom Theme Utility */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        <span>
          {modules.length} Modul &middot; {totalExamplesCount} Contoh
        </span>
        <ThemeToggleButton isDark={isDark} onToggle={onToggleTheme} />
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-72 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            aria-hidden="true"
          />
          <aside className="relative z-10 w-80 max-w-[85vw] h-full shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
