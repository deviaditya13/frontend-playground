import { StyleModule } from '../../types/styleCheatsheet';

export const scssMixinExtendModule: StyleModule = {
  id: 'scss-mixin-extend',
  number: '09',
  title: 'SCSS Mixin & Extend',
  shortTitle: 'SCSS Mixin & Extend',
  summary:
    'Menghindari duplikasi kode CSS dengan membuat pola gaya yang dapat digunakan ulang menggunakan @mixin berparameter, @include, blok @content, dan @extend %placeholder.',
  keyPoints: [
    'Gunakan @mixin ketika pola gaya membutuhkan argumen dinamis (seperti warna, ukuran, atau breakpoint).',
    'Gunakan @extend %nama-placeholder ketika beberapa kelas berbagi blok gaya statis yang persis sama agar selectornya digabung di CSS output.',
    'Blok @content di dalam mixin memungkinkan Anda membungkus aturan media query secara rapi.',
  ],
  examples: [
    {
      id: 'mixin-dengan-parameter',
      title: '@mixin dengan Parameter & Nilai Default',
      explanation:
        'Satu @mixin tombol-varian dapat menghasilkan berbagai variasi tombol yang konsisten hanya dengan mengirimkan warna latar dan warna teks.',
      scssCode: `@mixin tombol-varian($bg, $text: #ffffff) {
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid transparent;
  background-color: $bg;
  color: $text;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
}

.btn-primer {
  @include tombol-varian(#2563eb);
}

.btn-bahaya {
  @include tombol-varian(#dc2626);
}`,
      cssCode: `.btn-primer {
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid transparent;
  background-color: #2563eb;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.btn-primer:hover {
  opacity: 0.9;
}

.btn-bahaya {
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid transparent;
  background-color: #dc2626;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.btn-bahaya:hover {
  opacity: 0.9;
}`,
      previewHtml: `<div style="display:flex;gap:10px;flex-wrap:wrap;">
  <button type="button" class="btn-primer">Simpan Perubahan</button>
  <button type="button" class="btn-bahaya">Hapus Item</button>
</div>`,
      previewCss: `.btn-primer, .btn-bahaya {
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid transparent;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 150ms ease;
}
.btn-primer { background-color: #2563eb; }
.btn-bahaya { background-color: #dc2626; }
.btn-primer:hover, .btn-bahaya:hover { opacity: 0.88; }`,
    },
    {
      id: 'extend-placeholder',
      title: 'Berbagi Gaya Statis dengan @extend %placeholder',
      explanation:
        'Selector placeholder (%) tidak akan muncul di file CSS hasil kompilasi kecuali ada kelas yang memanggilnya via @extend. SCSS otomatis menggabungkan selector secara efisien.',
      scssCode: `%kartu-dasar {
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
}

.kartu-ringkasan {
  @extend %kartu-dasar;
  font-weight: 600;
}

.kartu-catatan {
  @extend %kartu-dasar;
  background: #f8fafc;
}`,
      cssCode: `/* Selector digabung otomatis oleh SCSS */
.kartu-ringkasan, .kartu-catatan {
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
}

.kartu-ringkasan {
  font-weight: 600;
}

.kartu-catatan {
  background: #f8fafc;
}`,
      previewHtml: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
  <div class="kartu-ringkasan">Kartu Ringkasan (@extend)</div>
  <div class="kartu-catatan">Kartu Catatan (@extend)</div>
</div>`,
      previewCss: `.kartu-ringkasan, .kartu-catatan {
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
  font-size: 13px;
}
.kartu-ringkasan { font-weight: 600; }
.kartu-catatan { background: #f8fafc; }`,
    },
  ],
};
