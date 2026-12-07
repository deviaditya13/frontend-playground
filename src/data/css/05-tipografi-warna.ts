import { StyleModule } from '../../types/styleCheatsheet';

export const tipografiWarnaModule: StyleModule = {
  id: 'tipografi-warna',
  number: '05',
  title: 'Tipografi & CSS Variables',
  shortTitle: 'Tipografi & Warna',
  summary:
    'Mengatur skala huruf fluid dengan clamp(), kenyamanan baca lewat line-height dan max-width (ch), serta sistem tema terpusat menggunakan CSS Custom Properties (--var).',
  keyPoints: [
    'CSS Variables (--accent) dapat diubah saat runtime oleh JavaScript atau media query dark mode.',
    'clamp(min, preferred, max) menghasilkan ukuran font responsif mulus tanpa breakpoint bertumpuk.',
    'Beri line-height: 1.6 dan batas lebar 65ch pada paragraf panjang agar nyaman dibaca.',
  ],
  examples: [
    {
      id: 'css-custom-properties',
      title: 'CSS Custom Properties (--var) untuk Sistem Tema',
      explanation:
        'Definisikan token warna di level root atau komponen dengan awalan --, lalu panggil dengan var(--nama-token, nilaiFallback).',
      scssCode: `.tema-kartu {
  --warna-aksen: #0284c7;
  --latar-aksen: #e0f2fe;

  padding: 16px;
  border-radius: 10px;
  border: 1px solid var(--warna-aksen);
  background: var(--latar-aksen);
  color: #0c4a6e;

  &--hangat {
    --warna-aksen: #d97706;
    --latar-aksen: #fef3c7;
    color: #78350f;
  }
}`,
      cssCode: `.tema-kartu {
  --warna-aksen: #0284c7;
  --latar-aksen: #e0f2fe;

  padding: 16px;
  border-radius: 10px;
  border: 1px solid var(--warna-aksen);
  background: var(--latar-aksen);
  color: #0c4a6e;
}

.tema-kartu--hangat {
  --warna-aksen: #d97706;
  --latar-aksen: #fef3c7;
  color: #78350f;
}`,
      previewHtml: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
  <div class="tema-kartu">Tema Biru (--warna-aksen)</div>
  <div class="tema-kartu tema-kartu--hangat">Override Tema Hangat</div>
</div>`,
      previewCss: `.tema-kartu {
  --warna-aksen: #0284c7;
  --latar-aksen: #e0f2fe;
  padding: 14px;
  border-radius: 10px;
  border: 1px solid var(--warna-aksen);
  background: var(--latar-aksen);
  color: #0c4a6e;
  font-size: 13px;
  font-weight: 600;
}
.tema-kartu--hangat {
  --warna-aksen: #d97706;
  --latar-aksen: #fef3c7;
  color: #78350f;
}`,
    },
    {
      id: 'fluid-typography-clamp',
      title: 'Tipografi Fluid dengan clamp() & Keterbacaan Paragraf',
      explanation:
        'clamp(1.15rem, 2.5vw, 1.75rem) menjaga ukuran judul tetap proporsional di ponsel maupun desktop tanpa melompat mendadak.',
      scssCode: `.artikel-ringkas {
  .judul-fluid {
    font-size: clamp(1.15rem, 2.5vw, 1.65rem);
    line-height: 1.25;
    letter-spacing: -0.02em;
    font-weight: 700;
    color: #0f172a;
    text-wrap: balance;
  }

  .paragraf-nyaman {
    margin-top: 8px;
    max-width: 58ch;
    font-size: 14px;
    line-height: 1.65;
    color: #475569;
  }
}`,
      cssCode: `.judul-fluid {
  font-size: clamp(1.15rem, 2.5vw, 1.65rem);
  line-height: 1.25;
  letter-spacing: -0.02em;
  font-weight: 700;
  color: #0f172a;
  text-wrap: balance;
}

.paragraf-nyaman {
  margin-top: 8px;
  max-width: 58ch;
  font-size: 14px;
  line-height: 1.65;
  color: #475569;
}`,
      previewHtml: `<div class="artikel-ringkas">
  <div class="judul-fluid">Skala Tipografi Fluid yang Nyaman Dibaca</div>
  <p class="paragraf-nyaman">Batas lebar 58ch dan line-height 1.65 menjaga mata pembaca tidak kelelahan saat berpindah antar baris teks.</p>
</div>`,
      previewCss: `.artikel-ringkas {
  background: #ffffff;
  padding: 16px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
}
.judul-fluid {
  font-size: clamp(1.15rem, 2.5vw, 1.5rem);
  line-height: 1.25;
  letter-spacing: -0.02em;
  font-weight: 700;
  color: #0f172a;
}
.paragraf-nyaman {
  margin-top: 8px;
  max-width: 58ch;
  font-size: 13px;
  line-height: 1.65;
  color: #475569;
}`,
    },
  ],
};
