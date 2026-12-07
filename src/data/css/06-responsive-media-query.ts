import { StyleModule } from '../../types/styleCheatsheet';

export const responsiveMediaModule: StyleModule = {
  id: 'responsive-media-query',
  number: '06',
  title: 'Responsive & Media Query',
  shortTitle: 'Responsive Design',
  summary:
    'Membangun antarmuka yang beradaptasi mulus di berbagai ukuran layar menggunakan pendekatan mobile-first @media (min-width), fungsi matematika min()/max(), dan CSS Container Queries.',
  keyPoints: [
    'Tulis gaya dasar untuk layar sempit (mobile) terlebih dahulu, lalu perluas kolomnya di breakpoint @media (min-width: ...).',
    'Fungsi min(100%, 720px) sangat ringkas untuk membatasi lebar wadah tanpa perlu dua baris width dan max-width.',
    'Container Query (@container) membuat komponen beradaptasi terhadap lebar induknya sendiri, bukan lebar layar penuh.',
  ],
  examples: [
    {
      id: 'mobile-first-breakpoint',
      title: 'Pendekatan Mobile-First (@media min-width)',
      explanation:
        'Secara default kartu disusun bertumpuk 1 kolom agar nyaman di ponsel, lalu berubah menjadi 2 kolom sejajar saat lebar layar mencapai 640px ke atas.',
      scssCode: `$bp-tablet: 640px;

.grid-adaptif {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;

  @media (min-width: $bp-tablet) {
    grid-template-columns: 1fr 1fr;
  }

  .kotak-fitur {
    padding: 14px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    background: #ffffff;
    color: #0f172a;
  }
}`,
      cssCode: `.grid-adaptif {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

@media (min-width: 640px) {
  .grid-adaptif {
    grid-template-columns: 1fr 1fr;
  }
}

.kotak-fitur {
  padding: 14px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
}`,
      previewHtml: `<div class="grid-adaptif">
  <div class="kotak-fitur"><strong>Kolom 1</strong><div style="font-size:12px;color:#475569;margin-top:4px;">1 kolom di mobile, 2 kolom di layar &ge; 640px.</div></div>
  <div class="kotak-fitur"><strong>Kolom 2</strong><div style="font-size:12px;color:#475569;margin-top:4px;">Coba perkecil jendela browser untuk melihat perubahannya.</div></div>
</div>`,
      previewCss: `.grid-adaptif {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
@media (min-width: 640px) {
  .grid-adaptif {
    grid-template-columns: 1fr 1fr;
  }
}
.kotak-fitur {
  padding: 14px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
  font-size: 13px;
}`,
    },
    {
      id: 'fungsi-min-dan-container-query',
      title: 'Container Query (@container) & Fungsi min()',
      explanation:
        'Container query memungkinkan komponen berubah tata letak berdasarkan ukuran wadah pembungkusnya sendiri, sangat ideal untuk widget dashboard atau sidebar.',
      scssCode: `.wadah-komponen {
  container-type: inline-size;
  width: min(100%, 480px);
}

.kartu-profil {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;

  @container (min-width: 320px) {
    flex-direction: row;
    align-items: center;
  }
}`,
      cssCode: `.wadah-komponen {
  container-type: inline-size;
  width: min(100%, 480px);
}

.kartu-profil {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
}

@container (min-width: 320px) {
  .kartu-profil {
    flex-direction: row;
    align-items: center;
  }
}`,
      previewHtml: `<div class="wadah-komponen">
  <div class="kartu-profil">
    <div style="width:40px;height:40px;border-radius:8px;background:#2563eb;color:#fff;display:grid;place-items:center;font-weight:700;flex-shrink:0;">JS</div>
    <div>
      <div style="font-weight:600;font-size:13px;color:#0f172a;">Kartu Berbasis @container</div>
      <div style="font-size:12px;color:#475569;">Sejajar horizontal saat wadah &ge; 320px</div>
    </div>
  </div>
</div>`,
      previewCss: `.wadah-komponen {
  container-type: inline-size;
  width: min(100%, 480px);
}
.kartu-profil {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
}
@container (min-width: 320px) {
  .kartu-profil {
    flex-direction: row;
    align-items: center;
  }
}`,
    },
  ],
};
