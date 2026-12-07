import { StyleModule } from '../../types/styleCheatsheet';

export const scssFunctionLoopModule: StyleModule = {
  id: 'scss-function-loop',
  number: '10',
  title: 'SCSS Function, Loop & Module',
  shortTitle: 'SCSS Function & Loop',
  summary:
    'Mengotomasi pembuatan skala spacing, utilitas warna, dan kalkulasi unit CSS dengan fitur pemrograman SCSS: @use, @function, @if/@else, @each, dan @for.',
  keyPoints: [
    'Gunakan @use menggantikan @import lama agar namespace modul lebih bersih dan tidak bentrok.',
    '@function mengembalikan nilai (via @return) yang dapat dipakai di dalam properti CSS mana pun.',
    '@each pada Map ($peta-warna) menghasilkan kelas varian status secara otomatis tanpa mengetik berulang.',
  ],
  examples: [
    {
      id: 'scss-function-rem',
      title: 'Konversi Unit Otomatis dengan @function & @use',
      explanation:
        'Buat fungsi pembantu seperti px-ke-rem() menggunakan modul bawaan sass:math agar ukuran font dan jarak tetap konsisten berbasis rem.',
      scssCode: `@use 'sass:math';

@function rem($px) {
  @return math.div($px, 16) * 1rem;
}

.judul-terukur {
  font-size: rem(20); // Menghasilkan 1.25rem
  padding: rem(12) rem(16);
  border-radius: rem(8);
  background: #0f172a;
  color: #ffffff;
}`,
      cssCode: `.judul-terukur {
  font-size: 1.25rem;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  background: #0f172a;
  color: #ffffff;
}`,
      previewHtml: `<div class="judul-terukur">Ukuran 20px dikonversi ke 1.25rem</div>`,
      previewCss: `.judul-terukur {
  font-size: 1.1rem;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  background: #0f172a;
  color: #ffffff;
  font-weight: 600;
}`,
    },
    {
      id: 'scss-each-map-loop',
      title: 'Generate Kelas Utilitas dari Map dengan @each',
      explanation:
        'Simpan pasangan nama dan warna dalam SCSS Map, lalu iterasi dengan @each untuk membangkitkan seluruh kelas status sekaligus.',
      scssCode: `$status-warna: (
  'info': (#e0f2fe, #0369a1),
  'sukses': (#dcfce7, #15803d),
  'peringatan': (#fef3c7, #b45309)
);

@each $nama, $pasangan in $status-warna {
  $bg: nth($pasangan, 1);
  $fg: nth($pasangan, 2);

  .tag-#{$nama} {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 6px;
    background-color: $bg;
    color: $fg;
    font-size: 12px;
    font-weight: 600;
  }
}`,
      cssCode: `.tag-info {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 6px;
  background-color: #e0f2fe;
  color: #0369a1;
  font-size: 12px;
  font-weight: 600;
}

.tag-sukses {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 6px;
  background-color: #dcfce7;
  color: #15803d;
  font-size: 12px;
  font-weight: 600;
}

.tag-peringatan {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 6px;
  background-color: #fef3c7;
  color: #b45309;
  font-size: 12px;
  font-weight: 600;
}`,
      previewHtml: `<div style="display:flex;gap:8px;flex-wrap:wrap;">
  <span class="tag-info">.tag-info</span>
  <span class="tag-sukses">.tag-sukses</span>
  <span class="tag-peringatan">.tag-peringatan</span>
</div>`,
      previewCss: `.tag-info, .tag-sukses, .tag-peringatan {
  display: inline-block;
  padding: 5px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
}
.tag-info { background-color: #e0f2fe; color: #0369a1; }
.tag-sukses { background-color: #dcfce7; color: #15803d; }
.tag-peringatan { background-color: #fef3c7; color: #b45309; }`,
    },
  ],
};
