import React from 'react';

export const HomeHeroSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div className="max-w-3xl">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
          Personal Cheatsheet Interaktif &middot; Bahasa Indonesia
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12] text-balance">
          Dokumentasi &amp; Contoh Kode Belajar Web Development
        </h1>
        <p className="mt-5 text-base sm:text-lg leading-7 text-slate-600 dark:text-slate-300 max-w-2xl">
          Pilih jalur belajar untuk membuka catatan terstruktur lengkap dengan
          penjelasan ringkas, contoh kode siap salin, serta eksperimen langsung
          di browser.
        </p>
      </div>
    </section>
  );
};
