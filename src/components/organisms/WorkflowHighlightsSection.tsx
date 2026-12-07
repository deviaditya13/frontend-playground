import React from 'react';
import { TrackFeatureItem } from '../molecules/TrackFeatureItem';

export const WorkflowHighlightsSection: React.FC = () => {
  return (
    <section
      id="cara-pakai"
      className="border-t border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <TrackFeatureItem
            index="01"
            title="Perbandingan Dua Sintaks"
            description="Beralih instan antara TypeScript & JavaScript maupun SCSS & CSS pada setiap kotak contoh kode."
          />
          <TrackFeatureItem
            index="02"
            title="Eksperimen & Output Langsung"
            description="Jalankan cuplikan JavaScript di konsol mini atau ubah aturan CSS untuk melihat hasil pratinjau visual secara langsung."
          />
          <TrackFeatureItem
            index="03"
            title="Pencarian & Bookmark Lokal"
            description="Cari metode atau properti dengan cepat lewat sidebar dan simpan snippet favorit Anda di browser."
          />
        </div>
      </div>
    </section>
  );
};
