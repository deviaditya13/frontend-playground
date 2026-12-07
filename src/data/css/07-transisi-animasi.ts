import { StyleModule } from '../../types/styleCheatsheet';

export const transisiAnimasiModule: StyleModule = {
  id: 'transisi-animasi',
  number: '07',
  title: 'Transisi & Animasi',
  shortTitle: 'Transisi & Animasi',
  summary:
    'Memberikan umpan balik visual yang halus dan cepat menggunakan CSS transition, transform GPU-friendly (translate, scale), @keyframes, serta dukungan aksesibilitas prefers-reduced-motion.',
  keyPoints: [
    'Animasikan properti transform dan opacity saja karena ringan di GPU dan tidak memicu reflow layout.',
    'Jaga durasi micro-interaction antara 120ms hingga 220ms dengan kurva cubic-bezier(0.16, 1, 0.3, 1).',
    'Sertakan @media (prefers-reduced-motion: reduce) untuk pengguna yang sensitif terhadap gerakan.',
  ],
  examples: [
    {
      id: 'hover-transition-halus',
      title: 'Transisi Interaktif pada Tombol & Kartu',
      explanation:
        'Tentukan properti spesifik yang ditransisikan (bukan transition: all) agar performa tetap optimal dan perilaku animasi selalu terprediksi.',
      scssCode: `.tombol-aksi {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background: #0f172a;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
  transition: transform 160ms cubic-bezier(0.16, 1, 0.3, 1),
              background-color 160ms ease;

  &:hover {
    background: #2563eb;
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0) scale(0.98);
  }
}`,
      cssCode: `.tombol-aksi {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background: #0f172a;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
  transition: transform 160ms cubic-bezier(0.16, 1, 0.3, 1),
              background-color 160ms ease;
}

.tombol-aksi:hover {
  background: #2563eb;
  transform: translateY(-2px);
}

.tombol-aksi:active {
  transform: translateY(0) scale(0.98);
}`,
      previewHtml: `<button type="button" class="tombol-aksi">Arahkan & Klik Tombol Ini</button>`,
      previewCss: `.tombol-aksi {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background: #0f172a;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 160ms cubic-bezier(0.16, 1, 0.3, 1), background-color 160ms ease;
}
.tombol-aksi:hover {
  background: #2563eb;
  transform: translateY(-2px);
}
.tombol-aksi:active {
  transform: translateY(0) scale(0.98);
}`,
    },
    {
      id: 'keyframes-shimmer-loading',
      title: 'Animasi @keyframes untuk Skeleton Loader',
      explanation:
        '@keyframes mendefinisikan urutan animasi berulang seperti indikator loading skeleton yang ringan tanpa JavaScript.',
      scssCode: `@keyframes geser-kilau {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.skeleton-bar {
  height: 14px;
  border-radius: 6px;
  background: linear-gradient(90deg, #e2e8f0 25%, #f8fafc 50%, #e2e8f0 75%);
  background-size: 200% 100%;
  animation: geser-kilau 1.6s infinite linear;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
}`,
      cssCode: `@keyframes geser-kilau {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.skeleton-bar {
  height: 14px;
  border-radius: 6px;
  background: linear-gradient(90deg, #e2e8f0 25%, #f8fafc 50%, #e2e8f0 75%);
  background-size: 200% 100%;
  animation: geser-kilau 1.6s infinite linear;
}

@media (prefers-reduced-motion: reduce) {
  .skeleton-bar {
    animation: none;
  }
}`,
      previewHtml: `<div style="display:flex;flex-direction:column;gap:8px;">
  <div class="skeleton-bar" style="width:60%;"></div>
  <div class="skeleton-bar" style="width:92%;"></div>
  <div class="skeleton-bar" style="width:76%;"></div>
</div>`,
      previewCss: `@keyframes geser-kilau {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
.skeleton-bar {
  height: 14px;
  border-radius: 6px;
  background: linear-gradient(90deg, #cbd5e1 25%, #f1f5f9 50%, #cbd5e1 75%);
  background-size: 200% 100%;
  animation: geser-kilau 1.6s infinite linear;
}
@media (prefers-reduced-motion: reduce) {
  .skeleton-bar { animation: none; }
}`,
    },
  ],
};
