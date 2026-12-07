import React, { useRef, useEffect } from 'react';
import {
  Search,
  X,
  Bookmark,
  Layers,
  Sun,
  Moon,
} from 'lucide-react';
import { StyleModule } from '../types/styleCheatsheet';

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
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari properti atau SCSS..."
            aria-label="Cari properti atau SCSS"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 py-2 pl-9 pr-8 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/20 transition-colors"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Hapus pencarian"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-mono text-slate-400"
            >
              /
            </span>
          )}
        </div>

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
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {isDark ? (
            <>
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Terang</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Gelap</span>
            </>
          )}
        </button>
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
