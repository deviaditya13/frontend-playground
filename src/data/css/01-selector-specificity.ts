import { StyleModule } from '../../types/styleCheatsheet';

export const selectorSpecificityModule: StyleModule = {
  id: 'selector-specificity',
  number: '01',
  title: 'Selector & Specificity',
  shortTitle: 'Selector & Specificity',
  summary:
    'Memilih elemen HTML secara tepat menggunakan class, attribute, combinator, dan pseudo-class modern, sekaligus memahami aturan bobot specificity agar gaya CSS mudah dirawat.',
  keyPoints: [
    'Gunakan class selector (.card) sebagai standar utama styling agar specificity tetap rendah dan konsisten.',
    'Combinator (>, +, ~) menargetkan elemen berdasarkan relasi langsung antar elemen di DOM.',
    'Pseudo-class :is() dan :where() membantu mengelompokkan selector kompleks dengan kontrol specificity.',
  ],
  examples: [
    {
      id: 'class-attribute-dan-pseudo',
      title: 'Class, Attribute & Pseudo-Class (:hover, :nth-child)',
      explanation:
        'Kombinasikan selector class dengan attribute selector ([data-status="aktif"]) dan pseudo-class untuk memberi gaya berdasarkan state atau posisi elemen tanpa perlu class tambahan di HTML.',
      tip: 'Hindari menggunakan ID selector (#header) untuk styling komponen berulang karena bobot specificity-nya terlalu tinggi.',
      scssCode: `.daftar-menu {
  display: flex;
  flex-direction: column;
  gap: 8px;

  .menu-item {
    padding: 10px 14px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    background: #ffffff;
    color: #0f172a;
    transition: border-color 150ms ease, transform 150ms ease;

    &:hover {
      border-color: #2563eb;
      transform: translateX(4px);
    }

    &[data-aktif="true"] {
      background: #eff6ff;
      border-color: #2563eb;
      color: #1d4ed8;
      font-weight: 600;
    }

    &:last-child {
      border-style: dashed;
    }
  }
}`,
      cssCode: `.daftar-menu {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.menu-item {
  padding: 10px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: #ffffff;
  color: #0f172a;
  transition: border-color 150ms ease, transform 150ms ease;
}

.menu-item:hover {
  border-color: #2563eb;
  transform: translateX(4px);
}

.menu-item[data-aktif="true"] {
  background: #eff6ff;
  border-color: #2563eb;
  color: #1d4ed8;
  font-weight: 600;
}

.menu-item:last-child {
  border-style: dashed;
}`,
      previewHtml: `<div class="daftar-menu">
  <div class="menu-item" data-aktif="true">01. Beranda (Aktif)</div>
  <div class="menu-item">02. Dokumentasi (Arahkan kursor)</div>
  <div class="menu-item">03. Pengaturan (last-child)</div>
</div>`,
      previewCss: `.daftar-menu {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
}
.menu-item {
  padding: 10px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: #ffffff;
  color: #0f172a;
  cursor: pointer;
  transition: border-color 150ms ease, transform 150ms ease;
}
.menu-item:hover {
  border-color: #2563eb;
  transform: translateX(4px);
}
.menu-item[data-aktif="true"] {
  background: #eff6ff;
  border-color: #2563eb;
  color: #1d4ed8;
  font-weight: 600;
}
.menu-item:last-child {
  border-style: dashed;
}`,
    },
    {
      id: 'combinator-dan-where',
      title: 'Combinator (> , +) & Pseudo-Class :not()',
      explanation:
        'Child combinator (>) hanya memilih anak langsung, adjacent sibling (+) memilih elemen tepat setelahnya, dan :not() mengecualikan elemen tertentu.',
      scssCode: `.grup-tombol {
  display: flex;
  gap: 8px;

  > button {
    padding: 8px 14px;
    border-radius: 6px;
    border: 1px solid #94a3b8;
    background: #f8fafc;
    color: #0f172a;

    &:not(:disabled):hover {
      background: #0f172a;
      color: #ffffff;
    }

    &:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
  }
}`,
      cssCode: `.grup-tombol {
  display: flex;
  gap: 8px;
}

.grup-tombol > button {
  padding: 8px 14px;
  border-radius: 6px;
  border: 1px solid #94a3b8;
  background: #f8fafc;
  color: #0f172a;
}

.grup-tombol > button:not(:disabled):hover {
  background: #0f172a;
  color: #ffffff;
}

.grup-tombol > button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}`,
      previewHtml: `<div class="grup-tombol">
  <button type="button">Simpan</button>
  <button type="button">Pratinjau</button>
  <button type="button" disabled>Nonaktif</button>
</div>`,
      previewCss: `.grup-tombol {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.grup-tombol > button {
  padding: 8px 14px;
  border-radius: 6px;
  border: 1px solid #94a3b8;
  background: #f8fafc;
  color: #0f172a;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 150ms ease, color 150ms ease;
}
.grup-tombol > button:not(:disabled):hover {
  background: #0f172a;
  color: #ffffff;
  border-color: #0f172a;
}
.grup-tombol > button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}`,
    },
    {
      id: 'specificity-bobot',
      title: 'Memahami Bobot Specificity (0,1,0 vs 0,2,0)',
      explanation:
        'Jika dua aturan menargetkan elemen yang sama, selector dengan bobot lebih tinggi akan menang. Jika bobotnya setara, aturan yang ditulis paling bawah akan berlaku.',
      scssCode: `// Bobot (0, 1, 0) - satu class
.kartu-info {
  padding: 14px 16px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #334155;

  // Bobot (0, 2, 0) - dua class, menang atas .kartu-info saja
  &.prioritas {
    background: #fef3c7;
    border-color: #d97706;
    color: #92400e;
    font-weight: 600;
  }
}`,
      cssCode: `.kartu-info {
  padding: 14px 16px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #334155;
}

/* Bobot (0, 2, 0) menang atas (0, 1, 0) */
.kartu-info.prioritas {
  background: #fef3c7;
  border-color: #d97706;
  color: #92400e;
  font-weight: 600;
}`,
      previewHtml: `<div style="display:flex;flex-direction:column;gap:8px;">
  <div class="kartu-info">Kartu standar (bobot 0,1,0)</div>
  <div class="kartu-info prioritas">Kartu prioritas (bobot 0,2,0 menang)</div>
</div>`,
      previewCss: `.kartu-info {
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #334155;
  font-size: 13px;
}
.kartu-info.prioritas {
  background: #fef3c7;
  border-color: #d97706;
  color: #92400e;
  font-weight: 600;
}`,
    },
  ],
};
