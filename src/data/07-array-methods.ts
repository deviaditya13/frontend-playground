import { CheatsheetModule } from '../types/cheatsheet';

export const arrayMethodsModule: CheatsheetModule = {
  id: 'array-methods',
  number: '07',
  title: 'Array Methods (map, filter, reduce, find, some, every)',
  shortTitle: 'Array Methods',
  summary:
    'Transformasi dan agregasi data deklaratif tanpa loop manual: mengubah bentuk elemen dengan map, menyaring dengan filter, mencari item spesifik dengan find, validasi dengan some/every, dan mengakumulasi nilai dengan reduce.',
  keyPoints: [
    'Semua method ini (map, filter, reduce, find, some, every) tidak mengubah array asli.',
    'Method chaining (misal filter().map().reduce()) membuat pipeline olah data sangat ekspresif.',
    'Gunakan find() alih-alih filter()[0] ketika hanya mencari satu elemen pertama yang cocok.',
  ],
  examples: [
    {
      id: 'map-dan-filter',
      title: 'Transformasi dengan map() & Penyaringan dengan filter()',
      explanation:
        'filter() menyeleksi elemen yang memenuhi kondisi (true), sedangkan map() mengubah setiap elemen menjadi bentuk baru dengan panjang array yang sama.',
      tsCode: `interface Produk {
  nama: string;
  harga: number;
  stok: number;
}

const katalog: Produk[] = [
  { nama: 'Keyboard Mekanikal', harga: 650000, stok: 4 },
  { nama: 'Mouse Wireless', harga: 250000, stok: 0 },
  { nama: 'Monitor 24"', harga: 2100000, stok: 2 },
];

const produkTersedia = katalog.filter((item) => item.stok > 0);
const labelKatalog: string[] = produkTersedia.map(
  (item) => \`\${item.nama} (Rp\${item.harga.toLocaleString('id-ID')})\`
);

console.log('Jumlah tersedia:', produkTersedia.length);
console.log('Label:', labelKatalog);`,
      jsCode: `const katalog = [
  { nama: 'Keyboard Mekanikal', harga: 650000, stok: 4 },
  { nama: 'Mouse Wireless', harga: 250000, stok: 0 },
  { nama: 'Monitor 24"', harga: 2100000, stok: 2 },
];

const produkTersedia = katalog.filter((item) => item.stok > 0);
const labelKatalog = produkTersedia.map(
  (item) => \`\${item.nama} (Rp\${item.harga.toLocaleString('id-ID')})\`
);

console.log('Jumlah tersedia:', produkTersedia.length);
console.log('Label:', labelKatalog);`,
      defaultOutput: [
        'Jumlah tersedia: 2',
        'Label: ["Keyboard Mekanikal (Rp650.000)", "Monitor 24\\" (Rp2.100.000)"]',
      ],
    },
    {
      id: 'reduce-agregasi',
      title: 'Agregasi & Pengelompokan dengan reduce()',
      explanation:
        'reduce() menggabungkan seluruh elemen array menjadi satu nilai akhir: bisa berupa angka (total), string, atau bahkan object pengelompokan.',
      tip: 'Selalu sertakan initial value (argumen kedua reduce, misal 0 atau {}) agar aman saat array kosong.',
      tsCode: `interface ItemKeranjang {
  nama: string;
  kategori: 'elektronik' | 'aksesoris';
  subtotal: number;
}

const keranjang: ItemKeranjang[] = [
  { nama: 'SSD 1TB', kategori: 'elektronik', subtotal: 1200000 },
  { nama: 'Kabel USB-C', kategori: 'aksesoris', subtotal: 85000 },
  { nama: 'Webcam HD', kategori: 'elektronik', subtotal: 450000 },
];

const totalHarga: number = keranjang.reduce((acc, item) => acc + item.subtotal, 0);

const jumlahPerKategori = keranjang.reduce<Record<string, number>>((acc, item) => {
  acc[item.kategori] = (acc[item.kategori] ?? 0) + 1;
  return acc;
}, {});

console.log('Total Belanja:', totalHarga);
console.log('Per Kategori:', jumlahPerKategori);`,
      jsCode: `const keranjang = [
  { nama: 'SSD 1TB', kategori: 'elektronik', subtotal: 1200000 },
  { nama: 'Kabel USB-C', kategori: 'aksesoris', subtotal: 85000 },
  { nama: 'Webcam HD', kategori: 'elektronik', subtotal: 450000 },
];

const totalHarga = keranjang.reduce((acc, item) => acc + item.subtotal, 0);

const jumlahPerKategori = keranjang.reduce((acc, item) => {
  acc[item.kategori] = (acc[item.kategori] ?? 0) + 1;
  return acc;
}, {});

console.log('Total Belanja:', totalHarga);
console.log('Per Kategori:', jumlahPerKategori);`,
      defaultOutput: [
        'Total Belanja: 1735000',
        'Per Kategori: {"elektronik":2,"aksesoris":1}',
      ],
    },
    {
      id: 'find-some-every',
      title: 'Pencarian & Validasi: find(), some(), every()',
      explanation:
        'find() mengembalikan item pertama yang cocok (atau undefined). some() mengecek apakah minimal satu elemen memenuhi syarat, sedangkan every() memastikan seluruh elemen lolos syarat.',
      tsCode: `interface Tugas {
  id: number;
  judul: string;
  selesai: boolean;
}

const daftarTugas: Tugas[] = [
  { id: 1, judul: 'Setup Vite', selesai: true },
  { id: 2, judul: 'Buat Komponen', selesai: true },
  { id: 3, judul: 'Tulis Unit Test', selesai: false },
];

const tugasTarget = daftarTugas.find((t) => t.id === 2);
const adaYangBelumSelesai: boolean = daftarTugas.some((t) => !t.selesai);
const semuaSelesai: boolean = daftarTugas.every((t) => t.selesai);

console.log('Ditemukan id 2:', tugasTarget?.judul);
console.log('Ada tugas tertunda (some):', adaYangBelumSelesai);
console.log('Semua tuntas (every):', semuaSelesai);`,
      jsCode: `const daftarTugas = [
  { id: 1, judul: 'Setup Vite', selesai: true },
  { id: 2, judul: 'Buat Komponen', selesai: true },
  { id: 3, judul: 'Tulis Unit Test', selesai: false },
];

const tugasTarget = daftarTugas.find((t) => t.id === 2);
const adaYangBelumSelesai = daftarTugas.some((t) => !t.selesai);
const semuaSelesai = daftarTugas.every((t) => t.selesai);

console.log('Ditemukan id 2:', tugasTarget?.judul);
console.log('Ada tugas tertunda (some):', adaYangBelumSelesai);
console.log('Semua tuntas (every):', semuaSelesai);`,
      defaultOutput: [
        'Ditemukan id 2: Buat Komponen',
        'Ada tugas tertunda (some): true',
        'Semua tuntas (every): false',
      ],
    },
    {
      id: 'sort-dan-chaining',
      title: 'Pengurutan Aman (toSorted / salin) & Method Chaining',
      explanation:
        'Array.prototype.sort() mengubah array asli secara langsung! Gunakan salinan [...arr].sort() atau method modern toSorted() sebelum merangkai transformasi.',
      tsCode: `interface SkorPemain {
  nama: string;
  poin: number;
}

const papanSkor: SkorPemain[] = [
  { nama: 'Dimas', poin: 420 },
  { nama: 'Laras', poin: 890 },
  { nama: 'Fajar', poin: 610 },
];

const duaTeratas: string[] = [...papanSkor]
  .sort((a, b) => b.poin - a.poin)
  .slice(0, 2)
  .map((p, idx) => \`#\${idx + 1} \${p.nama} (\${p.poin})\`);

console.log('Top 2:', duaTeratas);
console.log('Urutan asli aman:', papanSkor.map((p) => p.nama));`,
      jsCode: `const papanSkor = [
  { nama: 'Dimas', poin: 420 },
  { nama: 'Laras', poin: 890 },
  { nama: 'Fajar', poin: 610 },
];

const duaTeratas = [...papanSkor]
  .sort((a, b) => b.poin - a.poin)
  .slice(0, 2)
  .map((p, idx) => \`#\${idx + 1} \${p.nama} (\${p.poin})\`);

console.log('Top 2:', duaTeratas);
console.log('Urutan asli aman:', papanSkor.map((p) => p.nama));`,
      defaultOutput: [
        'Top 2: ["#1 Laras (890)", "#2 Fajar (610)"]',
        'Urutan asli aman: ["Dimas", "Laras", "Fajar"]',
      ],
    },
  ],
};
