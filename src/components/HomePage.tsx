import React from 'react';
import {
  ArrowRight,
  Code2,
  Layers,
  Sun,
  Moon,
} from 'lucide-react';
import { cheatsheetModules } from '../data';
import { cssCheatsheetModules } from '../data/css';

export type AppView = 'home' | 'js-ts' | 'css-scss';

interface HomePageProps {
  onNavigate: (view: AppView) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  isDark,
  onToggleTheme,
}) => {
  const jsExampleCount = cheatsheetModules.reduce(
    (sum, mod) => sum + mod.examples.length,
    0
  );
  const cssExampleCount = cssCheatsheetModules.reduce(
    (sum, mod) => sum + mod.examples.length,
    0
  );

  const featuredJsModules = [
    cheatsheetModules[0],
    cheatsheetModules[4],
    cheatsheetModules[6],
    cheatsheetModules[8],
    cheatsheetModules[9],
  ];

  const featuredCssModules = [
    cssCheatsheetModules[0],
    cssCheatsheetModules[2],
    cssCheatsheetModules[3],
    cssCheatsheetModules[7],
    cssCheatsheetModules[8],
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Bar: 3-zone contract */}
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

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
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
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              Personal Cheatsheet Interaktif &middot; Bahasa Indonesia
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12] text-balance">
              Dokumentasi &amp; Contoh Kode Belajar Web Development
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-7 text-slate-600 dark:text-slate-300 max-w-2xl">
              Pilih jalur belajar untuk membuka catatan terstruktur lengkap
              dengan penjelasan ringkas, contoh kode siap salin, serta
              eksperimen langsung di browser.
            </p>
          </div>
        </section>

        {/* Two Track Selection Cards */}
        <section
          id="jalur-belajar"
          className="mx-auto max-w-6xl px-5 sm:px-8 pb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Track 1: Belajar JS/TS */}
            <article className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Code2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    {cheatsheetModules.length} Modul &middot; {jsExampleCount}{' '}
                    Contoh &middot; Live Runner
                  </span>
                </div>

                <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Belajar JS/TS
                </h2>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                  Kumpulan materi inti JavaScript dan TypeScript dari variabel,
                  percabangan, fungsi, manipulasi array &amp; object, hingga
                  async/await dan fitur ES6 modern.
                </p>

                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                    Cuplikan Modul Tersedia
                  </p>
                  <ul className="space-y-2">
                    {featuredJsModules.map((mod) => (
                      <li
                        key={mod.id}
                        className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <span className="font-mono text-xs text-blue-600 dark:text-blue-400 tabular-nums shrink-0">
                          {mod.number}
                        </span>
                        <span className="truncate">{mod.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => onNavigate('js-ts')}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                >
                  <span>Buka Materi JS/TS</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Track 2: Belajar CSS/SCSS */}
            <article className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600 text-white">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    {cssCheatsheetModules.length} Modul &middot;{' '}
                    {cssExampleCount} Contoh &middot; Live Preview
                  </span>
                </div>

                <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Belajar CSS/SCSS
                </h2>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                  Panduan tata letak dan styling antarmuka web modern mulai dari
                  selector, Flexbox, CSS Grid, responsif, transisi, hingga
                  variabel, nesting, mixin, dan loop di SCSS.
                </p>

                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                    Cuplikan Modul Tersedia
                  </p>
                  <ul className="space-y-2">
                    {featuredCssModules.map((mod) => (
                      <li
                        key={mod.id}
                        className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <span className="font-mono text-xs text-teal-600 dark:text-teal-400 tabular-nums shrink-0">
                          {mod.number}
                        </span>
                        <span className="truncate">{mod.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => onNavigate('css-scss')}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                >
                  <span>Buka Materi CSS/SCSS</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* Quiet Workflow Highlights */}
        <section
          id="cara-pakai"
          className="border-t border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/30"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <p className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                  01
                </p>
                <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                  Perbandingan Dua Sintaks
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  Beralih instan antara TypeScript &amp; JavaScript maupun SCSS
                  &amp; CSS pada setiap kotak contoh kode.
                </p>
              </div>

              <div>
                <p className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                  02
                </p>
                <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                  Eksperimen &amp; Output Langsung
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  Jalankan cuplikan JavaScript di konsol mini atau ubah aturan
                  CSS untuk melihat hasil pratinjau visual secara langsung.
                </p>
              </div>

              <div>
                <p className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                  03
                </p>
                <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                  Pencarian &amp; Bookmark Lokal
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  Cari metode atau properti dengan cepat lewat sidebar dan simpan
                  snippet favorit Anda di browser.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8 py-5 text-xs text-slate-500 dark:text-slate-400">
          <span>Belajar Kode &middot; Cheatsheet Interaktif JS/TS &amp; CSS/SCSS</span>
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
    </div>
  );
};
