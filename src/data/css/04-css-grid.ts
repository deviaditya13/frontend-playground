import { StyleModule } from '../../types/styleCheatsheet';

export const cssGridModule: StyleModule = {
  id: 'css-grid',
  number: '04',
  title: 'CSS Grid Layout',
  shortTitle: 'CSS Grid',
  summary:
    'Sistem tata letak dua dimensi (baris dan kolom sekaligus) untuk membangun galeri kartu responsif otomatis tanpa media query, layout bento asimetris, dan dashboard.',
  keyPoints: [
    'Satuan fr (fraction) membagi sisa ruang grid secara proporsional antar kolom.',
    'repeat(auto-fit, minmax(160px, 1fr)) membuat jumlah kolom menyesuaikan lebar layar secara otomatis.',
    'grid-column: span 2 memungkinkan satu item unggulan melebar melintasi dua kolom.',
  ],
  examples: [
    {
      id: 'grid-auto-fit-minmax',
      title: 'Grid Responsif Otomatis (auto-fit + minmax)',
      explanation:
        'Pola paling populer di CSS modern: kolom otomatis berjajar sebanyak mungkin selama lebarnya minimal 150px, lalu turun ke baris baru saat ruang sempit.',
      scssCode: `.galeri-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 10px;

  .sel-grid {
    padding: 16px 12px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    background: #ffffff;
    color: #0f172a;
    text-align: center;
    font-weight: 600;
  }
}`,
      cssCode: `.galeri-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 10px;
}

.sel-grid {
  padding: 16px 12px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
  text-align: center;
  font-weight: 600;
}`,
      previewHtml: `<div class="galeri-grid">
  <div class="sel-grid">Kartu 01</div>
  <div class="sel-grid">Kartu 02</div>
  <div class="sel-grid">Kartu 03</div>
  <div class="sel-grid">Kartu 04</div>
</div>`,
      previewCss: `.galeri-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 10px;
}
.sel-grid {
  padding: 16px 12px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
  text-align: center;
  font-size: 13px;
  font-weight: 600;
}`,
    },
    {
      id: 'bento-span-kolom',
      title: 'Layout Bento Asimetris dengan grid-column: span',
      explanation:
        'Buat item utama menonjol dengan membentangkannya melintasi dua kolom atau dua baris menggunakan span.',
      scssCode: `.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;

  .bento-item {
    padding: 14px;
    border-radius: 8px;
    background: #f1f5f9;
    border: 1px solid #cbd5e1;
    color: #0f172a;

    &.unggulan {
      grid-column: span 2;
      background: #1e293b;
      border-color: #1e293b;
      color: #ffffff;
    }
  }
}`,
      cssCode: `.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.bento-item {
  padding: 14px;
  border-radius: 8px;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  color: #0f172a;
}

.bento-item.unggulan {
  grid-column: span 2;
  background: #1e293b;
  border-color: #1e293b;
  color: #ffffff;
}`,
      previewHtml: `<div class="bento-grid">
  <div class="bento-item unggulan">Item Unggulan (span 2 kolom)</div>
  <div class="bento-item">Metrik A</div>
  <div class="bento-item">Metrik B</div>
  <div class="bento-item">Metrik C</div>
  <div class="bento-item">Metrik D</div>
</div>`,
      previewCss: `.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  font-size: 13px;
}
.bento-item {
  padding: 14px;
  border-radius: 8px;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  color: #0f172a;
  font-weight: 500;
}
.bento-item.unggulan {
  grid-column: span 2;
  background: #1e293b;
  border-color: #1e293b;
  color: #ffffff;
}`,
    },
    {
      id: 'place-items-center',
      title: 'Perataan Tengah Instan dengan place-items: center',
      explanation:
        'Pada CSS Grid, satu baris place-items: center langsung menengahkan konten secara horizontal dan vertikal sekaligus.',
      scssCode: `.kanvas-tengah {
  display: grid;
  place-items: center;
  height: 110px;
  border-radius: 10px;
  border: 1px dashed #94a3b8;
  background: #f8fafc;

  .lencana-tengah {
    padding: 8px 16px;
    border-radius: 6px;
    background: #0f172a;
    color: #ffffff;
    font-size: 13px;
  }
}`,
      cssCode: `.kanvas-tengah {
  display: grid;
  place-items: center;
  height: 110px;
  border-radius: 10px;
  border: 1px dashed #94a3b8;
  background: #f8fafc;
}

.lencana-tengah {
  padding: 8px 16px;
  border-radius: 6px;
  background: #0f172a;
  color: #ffffff;
  font-size: 13px;
}`,
      previewHtml: `<div class="kanvas-tengah">
  <span class="lencana-tengah">Tepat di Tengah</span>
</div>`,
      previewCss: `.kanvas-tengah {
  display: grid;
  place-items: center;
  height: 100px;
  border-radius: 10px;
  border: 1px dashed #94a3b8;
  background: #f8fafc;
}
.lencana-tengah {
  padding: 8px 16px;
  border-radius: 6px;
  background: #0f172a;
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
}`,
    },
  ],
};
