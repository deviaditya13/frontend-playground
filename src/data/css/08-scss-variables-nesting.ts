import { StyleModule } from '../../types/styleCheatsheet';

export const scssVariablesNestingModule: StyleModule = {
  id: 'scss-variables-nesting',
  number: '08',
  title: 'SCSS Variables & Nesting',
  shortTitle: 'SCSS Variables & Nesting',
  summary:
    'Memanfaatkan kekuatan preprocessor SCSS untuk menyimpan token desain dengan variabel ($), menulis struktur selector bersarang yang teratur, dan merangkai kelas BEM menggunakan parent selector (&).',
  keyPoints: [
    'Variabel SCSS ($primary) dikompilasi saat build time, berbeda dengan CSS Variables (--primary) yang hidup di browser.',
    'Parent selector (&) merepresentasikan selector induk—ideal untuk &:hover, &::before, dan modifier BEM (&--sukses).',
    'Batasi kedalaman nesting maksimal 3 tingkat agar hasil CSS tidak memiliki specificity berlebihan.',
  ],
  examples: [
    {
      id: 'scss-variables-dan-default',
      title: 'Variabel SCSS ($) & Flag !default',
      explanation:
        'Flag !default menetapkan nilai bawaan yang bisa ditimpa oleh file konfigurasi lain sebelum modul diimpor. Saat dikompilasi ke CSS, variabel diganti langsung dengan nilainya.',
      scssCode: `$radius-standar: 8px !default;
$warna-primer: #2563eb;
$warna-teks: #ffffff;
$spasi-y: 10px;
$spasi-x: 16px;

.lencana-scss {
  display: inline-block;
  padding: $spasi-y $spasi-x;
  border-radius: $radius-standar;
  background-color: $warna-primer;
  color: $warna-teks;
  font-weight: 600;
}`,
      cssCode: `/* Hasil kompilasi SCSS ke CSS */
.lencana-scss {
  display: inline-block;
  padding: 10px 16px;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  font-weight: 600;
}`,
      previewHtml: `<span class="lencana-scss">Dikompilasi dari Variabel SCSS</span>`,
      previewCss: `.lencana-scss {
  display: inline-block;
  padding: 10px 16px;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
}`,
    },
    {
      id: 'scss-bem-parent-selector',
      title: 'Nesting & Pola BEM dengan Parent Selector (&)',
      explanation:
        'Dalam metodologi BEM (Block__Element--Modifier), karakter & digabung langsung dengan __ atau -- sehingga kode sangat terstruktur tanpa menulis ulang nama blok induk.',
      tip: 'Di browser modern, CSS native juga mulai mendukung nesting (&), tetapi SCSS tetap unggul karena mendukung penggabungan string BEM seperti &__judul.',
      scssCode: `.notifikasi {
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;

  &__judul {
    font-size: 14px;
    font-weight: 700;
    color: #0f172a;
  }

  &__pesan {
    margin-top: 4px;
    font-size: 13px;
    color: #475569;
  }

  &--sukses {
    border-color: #16a34a;
    background: #f0fdf4;

    .notifikasi__judul {
      color: #166534;
    }
  }
}`,
      cssCode: `.notifikasi {
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
}

.notifikasi__judul {
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
}

.notifikasi__pesan {
  margin-top: 4px;
  font-size: 13px;
  color: #475569;
}

.notifikasi--sukses {
  border-color: #16a34a;
  background: #f0fdf4;
}

.notifikasi--sukses .notifikasi__judul {
  color: #166534;
}`,
      previewHtml: `<div class="notifikasi notifikasi--sukses">
  <div class="notifikasi__judul">Perubahan Tersimpan</div>
  <div class="notifikasi__pesan">Konfigurasi proyek berhasil diperbarui menggunakan pola BEM SCSS.</div>
</div>`,
      previewCss: `.notifikasi {
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
}
.notifikasi__judul {
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
}
.notifikasi__pesan {
  margin-top: 4px;
  font-size: 13px;
  color: #475569;
}
.notifikasi--sukses {
  border-color: #16a34a;
  background: #f0fdf4;
}
.notifikasi--sukses .notifikasi__judul {
  color: #166534;
}`,
    },
  ],
};
