import { StyleModule } from '../../types/styleCheatsheet';

export const boxModelPositioningModule: StyleModule = {
  id: 'box-model-positioning',
  number: '02',
  title: 'Box Model & Positioning',
  shortTitle: 'Box Model & Position',
  summary:
    'Memahami struktur ruang elemen (content, padding, border, margin), efek box-sizing: border-box, serta penempatan elemen menggunakan relative, absolute, dan sticky.',
  keyPoints: [
    'Selalu terapkan box-sizing: border-box agar padding dan border tidak menambah total lebar elemen.',
    'position: absolute menempatkan elemen relatif terhadap induk terdekat yang memiliki position selain static (biasanya relative).',
    'Gunakan aspect-ratio dan overflow: hidden untuk menjaga proporsi gambar atau kartu tetap rapi.',
  ],
  examples: [
    {
      id: 'box-sizing-border-box',
      title: 'Box Sizing: content-box vs border-box',
      explanation:
        'Dengan border-box, lebar width: 220px sudah mencakup konten, padding, dan border sehingga ukuran kotak tetap presisi dan tidak meluber keluar wadah.',
      scssCode: `.kotak-demo {
  width: 220px;
  padding: 16px;
  border: 4px solid #2563eb;
  border-radius: 8px;
  background: #eff6ff;
  color: #1e3a8a;

  &--default {
    box-sizing: content-box; // Total lebar menjadi 260px
    border-color: #d97706;
    background: #fffbeb;
    color: #92400e;
  }

  &--presisi {
    box-sizing: border-box; // Total lebar tetap 220px
  }
}`,
      cssCode: `.kotak-demo {
  width: 220px;
  padding: 16px;
  border: 4px solid #2563eb;
  border-radius: 8px;
  background: #eff6ff;
  color: #1e3a8a;
}

.kotak-demo--default {
  box-sizing: content-box; /* Total lebar menjadi 260px */
  border-color: #d97706;
  background: #fffbeb;
  color: #92400e;
}

.kotak-demo--presisi {
  box-sizing: border-box; /* Total lebar tetap 220px */
}`,
      previewHtml: `<div style="display:flex;flex-direction:column;gap:10px;align-items:flex-start;">
  <div class="kotak-demo kotak-demo--default">content-box (total 260px)</div>
  <div class="kotak-demo kotak-demo--presisi">border-box (pas 220px)</div>
</div>`,
      previewCss: `.kotak-demo {
  width: 220px;
  padding: 14px 16px;
  border: 4px solid #2563eb;
  border-radius: 8px;
  background: #eff6ff;
  color: #1e3a8a;
  font-size: 13px;
  font-weight: 500;
}
.kotak-demo--default {
  box-sizing: content-box;
  border-color: #d97706;
  background: #fffbeb;
  color: #92400e;
}
.kotak-demo--presisi {
  box-sizing: border-box;
}`,
    },
    {
      id: 'relative-dan-absolute',
      title: 'Position Relative & Absolute untuk Label Sudut',
      explanation:
        'Beri position: relative pada wadah kartu, lalu posisikan elemen anak dengan position: absolute menggunakan properti top, right, bottom, atau left.',
      scssCode: `.wadah-produk {
  position: relative;
  padding: 20px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;

  .label-pojok {
    position: absolute;
    top: 12px;
    right: 12px;
    padding: 4px 10px;
    border-radius: 6px;
    background: #0f172a;
    color: #ffffff;
    font-size: 11px;
    font-weight: 600;
  }
}`,
      cssCode: `.wadah-produk {
  position: relative;
  padding: 20px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
}

.label-pojok {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  background: #0f172a;
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
}`,
      previewHtml: `<div class="wadah-produk">
  <span class="label-pojok">Diskon 20%</span>
  <div style="font-weight:600;font-size:14px;">Keyboard Mekanikal TKL</div>
  <div style="margin-top:4px;font-size:12px;color:#475569;">Label menempel di pojok kanan atas berkat position: absolute.</div>
</div>`,
      previewCss: `.wadah-produk {
  position: relative;
  padding: 20px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
}
.label-pojok {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  background: #0f172a;
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
}`,
    },
    {
      id: 'overflow-dan-aspect-ratio',
      title: 'Kontrol Overflow & Aspect Ratio Modern',
      explanation:
        'Properti aspect-ratio mengunci perbandingan lebar dan tinggi secara otomatis tanpa trik padding-bottom lama, sedangkan text-overflow: ellipsis memotong teks panjang dalam satu baris.',
      scssCode: `.media-frame {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 180px;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  background: linear-gradient(135deg, #2563eb, #0284c7);
  color: #ffffff;
  font-weight: 600;
}

.teks-terpotong {
  max-width: 240px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}`,
      cssCode: `.media-frame {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 180px;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  background: linear-gradient(135deg, #2563eb, #0284c7);
  color: #ffffff;
  font-weight: 600;
}

.teks-terpotong {
  max-width: 240px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}`,
      previewHtml: `<div style="display:flex;flex-direction:column;gap:10px;">
  <div class="media-frame">16 : 9</div>
  <div class="teks-terpotong">Judul artikel yang sangat panjang akan terpotong otomatis di sini</div>
</div>`,
      previewCss: `.media-frame {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 180px;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  background: linear-gradient(135deg, #2563eb, #0284c7);
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
}
.teks-terpotong {
  max-width: 240px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 13px;
  color: #0f172a;
  background: #f1f5f9;
  padding: 6px 10px;
  border-radius: 6px;
}`,
    },
  ],
};
