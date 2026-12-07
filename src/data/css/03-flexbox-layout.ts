import { StyleModule } from '../../types/styleCheatsheet';

export const flexboxModule: StyleModule = {
  id: 'flexbox-layout',
  number: '03',
  title: 'Flexbox Layout',
  shortTitle: 'Flexbox Layout',
  summary:
    'Sistem tata letak satu dimensi yang sangat efisien untuk menyusun navbar, kartu sejajar, perataan tengah sempurna, serta distribusi ruang antar elemen secara responsif.',
  keyPoints: [
    'justify-content mengatur posisi sepanjang sumbu utama (horizontal pada row), sedangkan align-items mengatur sumbu silang (vertikal pada row).',
    'Gunakan gap untuk memberi jarak antar item flex tanpa perlu margin manual di tiap anak.',
    'flex: 1 membuat elemen mengisi seluruh sisa ruang yang tersedia secara merata.',
  ],
  examples: [
    {
      id: 'navbar-justify-align',
      title: 'Navbar Sejajar dengan justify-content & align-items',
      explanation:
        'Kombinasi display: flex, justify-content: space-between, dan align-items: center merupakan pola standar untuk menyusun header atau toolbar aplikasi web.',
      scssCode: `.navbar-demo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;

  .nav-links {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 13px;
    color: #475569;
  }

  .nav-cta {
    padding: 6px 12px;
    border-radius: 6px;
    background: #2563eb;
    color: #ffffff;
    font-size: 12px;
    font-weight: 600;
  }
}`,
      cssCode: `.navbar-demo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 13px;
  color: #475569;
}

.nav-cta {
  padding: 6px 12px;
  border-radius: 6px;
  background: #2563eb;
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
}`,
      previewHtml: `<div class="navbar-demo">
  <span style="font-weight:700;font-size:14px;color:#0f172a;">StudioUI</span>
  <div class="nav-links">
    <span>Produk</span>
    <span>Harga</span>
    <span>Dokumen</span>
  </div>
  <span class="nav-cta">Masuk</span>
</div>`,
      previewCss: `.navbar-demo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 13px;
  color: #475569;
}
.nav-cta {
  padding: 6px 12px;
  border-radius: 6px;
  background: #2563eb;
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
}`,
    },
    {
      id: 'flex-grow-dan-wrap',
      title: 'Distribusi Ruang dengan flex: 1 & flex-wrap',
      explanation:
        'flex: 1 membuat panel utama melebar mengisi sisa ruang, sementara flex-wrap: wrap membiarkan elemen turun ke baris baru ketika ruang menyempit.',
      scssCode: `.baris-fleksibel {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  .panel-samping {
    flex: 0 0 110px;
    padding: 12px;
    border-radius: 8px;
    background: #e2e8f0;
    color: #0f172a;
  }

  .panel-utama {
    flex: 1 1 180px;
    padding: 12px;
    border-radius: 8px;
    background: #dbeafe;
    color: #1e40af;
    font-weight: 600;
  }
}`,
      cssCode: `.baris-fleksibel {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.panel-samping {
  flex: 0 0 110px;
  padding: 12px;
  border-radius: 8px;
  background: #e2e8f0;
  color: #0f172a;
}

.panel-utama {
  flex: 1 1 180px;
  padding: 12px;
  border-radius: 8px;
  background: #dbeafe;
  color: #1e40af;
  font-weight: 600;
}`,
      previewHtml: `<div class="baris-fleksibel">
  <div class="panel-samping">Tetap 110px</div>
  <div class="panel-utama">flex: 1 (Mengisi sisa lebar otomatis)</div>
</div>`,
      previewCss: `.baris-fleksibel {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 13px;
}
.panel-samping {
  flex: 0 0 110px;
  padding: 12px;
  border-radius: 8px;
  background: #e2e8f0;
  color: #0f172a;
}
.panel-utama {
  flex: 1 1 180px;
  padding: 12px;
  border-radius: 8px;
  background: #dbeafe;
  color: #1e40af;
  font-weight: 600;
}`,
    },
    {
      id: 'centering-dan-column-push',
      title: 'Footer Kartu Selalu Rata Bawah (margin-top: auto)',
      explanation:
        'Pada wadah flex-direction: column dengan tinggi tetap, memberi margin-top: auto pada elemen terakhir mendorongnya menempel ke bagian bawah secara rapi.',
      scssCode: `.kartu-vertikal {
  display: flex;
  flex-direction: column;
  min-height: 130px;
  padding: 14px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;

  .aksi-bawah {
    margin-top: auto;
    padding-top: 10px;
    font-size: 12px;
    font-weight: 600;
    color: #2563eb;
  }
}`,
      cssCode: `.kartu-vertikal {
  display: flex;
  flex-direction: column;
  min-height: 130px;
  padding: 14px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
}

.aksi-bawah {
  margin-top: auto;
  padding-top: 10px;
  font-size: 12px;
  font-weight: 600;
  color: #2563eb;
}`,
      previewHtml: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
  <div class="kartu-vertikal">
    <div style="font-weight:600;font-size:13px;color:#0f172a;">Judul Singkat</div>
    <div class="aksi-bawah">Baca selengkapnya &rarr;</div>
  </div>
  <div class="kartu-vertikal">
    <div style="font-weight:600;font-size:13px;color:#0f172a;">Judul yang lebih panjang dua baris untuk perbandingan</div>
    <div class="aksi-bawah">Baca selengkapnya &rarr;</div>
  </div>
</div>`,
      previewCss: `.kartu-vertikal {
  display: flex;
  flex-direction: column;
  min-height: 120px;
  padding: 14px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
}
.aksi-bawah {
  margin-top: auto;
  padding-top: 10px;
  font-size: 12px;
  font-weight: 600;
  color: #2563eb;
}`,
    },
  ],
};
