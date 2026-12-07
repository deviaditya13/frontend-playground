import { CheatsheetModule } from '../types/cheatsheet';

export const es6ModernModule: CheatsheetModule = {
  id: 'es6-modern',
  number: '10',
  title: 'ES6 Modern (optional chaining, nullish coalescing, Set & Map)',
  shortTitle: 'ES6 Modern',
  summary:
    'Fitur modern JavaScript dan TypeScript yang membuat kode lebih tangguh dan ringkas: akses properti aman dengan Optional Chaining (?.), nilai fallback akurat dengan Nullish Coalescing (??), serta struktur koleksi modern Set dan Map.',
  keyPoints: [
    'Optional chaining (?.) mengembalikan undefined tanpa error saat mengakses properti dari nilai null atau undefined.',
    'Nullish coalescing (??) hanya memicu fallback untuk null dan undefined—tidak menganggap 0, false, atau "" sebagai nilai kosong.',
    'Set menyimpan nilai unik tanpa duplikat; Map menyimpan pasangan key-value dengan key bertipe apa pun dan urutan terjaga.',
  ],
  examples: [
    {
      id: 'optional-chaining',
      title: 'Optional Chaining (?.) pada Object, Array & Method',
      explanation:
        'Akses data bersarang dari API dengan aman tanpa menulis pengecekan bertingkat (user && user.profil && user.profil.kota). Bisa juga dipakai untuk memanggil method opsional.',
      tsCode: `interface ResponApi {
  pengguna?: {
    nama: string;
    kontak?: { telepon?: string };
    sapa?: () => string;
  };
  tags?: string[];
}

const respon: ResponApi = {
  pengguna: {
    nama: 'Taufik',
  },
};

const telepon = respon.pengguna?.kontak?.telepon;
const tagPertama = respon.tags?.[0];
const hasilSapa = respon.pengguna?.sapa?.();

console.log('Telepon:', telepon);
console.log('Tag pertama:', tagPertama);
console.log('Hasil method opsional:', hasilSapa);`,
      jsCode: `const respon = {
  pengguna: {
    nama: 'Taufik',
  },
};

const telepon = respon.pengguna?.kontak?.telepon;
const tagPertama = respon.tags?.[0];
const hasilSapa = respon.pengguna?.sapa?.();

console.log('Telepon:', telepon);
console.log('Tag pertama:', tagPertama);
console.log('Hasil method opsional:', hasilSapa);`,
      defaultOutput: [
        'Telepon: undefined',
        'Tag pertama: undefined',
        'Hasil method opsional: undefined',
      ],
    },
    {
      id: 'nullish-coalescing',
      title: 'Nullish Coalescing (??) vs Operator OR (||)',
      explanation:
        'Operator || mengembalikan fallback untuk semua nilai falsy (termasuk angka 0 dan string kosong ""). Operator ?? hanya mengganti nilai jika bernilai null atau undefined.',
      tip: 'Selalu gunakan ?? untuk nilai numerik seperti stok, skor, atau batas halaman yang boleh bernilai 0.',
      tsCode: `const batasStok: number = 0;
const judulKustom: string = '';
const zonaWaktu: string | null = null;

// Perbandingan || vs ??
console.log('Pakai || (0 dianggap falsy):', batasStok || 10);
console.log('Pakai ?? (0 dipertahankan):', batasStok ?? 10);

console.log('String kosong dengan ??:', judulKustom ?? 'Judul Default');
console.log('Null dengan ??:', zonaWaktu ?? 'Asia/Jakarta');`,
      jsCode: `const batasStok = 0;
const judulKustom = '';
const zonaWaktu = null;

// Perbandingan || vs ??
console.log('Pakai || (0 dianggap falsy):', batasStok || 10);
console.log('Pakai ?? (0 dipertahankan):', batasStok ?? 10);

console.log('String kosong dengan ??:', judulKustom ?? 'Judul Default');
console.log('Null dengan ??:', zonaWaktu ?? 'Asia/Jakarta');`,
      defaultOutput: [
        'Pakai || (0 dianggap falsy): 10',
        'Pakai ?? (0 dipertahankan): 0',
        'String kosong dengan ??: ',
        'Null dengan ??: Asia/Jakarta',
      ],
    },
    {
      id: 'set-unik',
      title: 'Set: Koleksi Nilai Unik & Menghapus Duplikat',
      explanation:
        'Set secara otomatis membuang nilai duplikat dan memiliki lookup .has() yang jauh lebih cepat (O(1)) dibandingkan Array.includes() pada dataset besar.',
      tsCode: `const tagKotor: string[] = ['react', 'ts', 'react', 'vite', 'ts', 'css'];

// Menghapus duplikat array dalam satu baris
const tagUnik: string[] = [...new Set(tagKotor)];

const bahasaFavorit = new Set<string>(['TypeScript', 'Python']);
bahasaFavorit.add('Go');
bahasaFavorit.add('TypeScript'); // Diabaikan karena sudah ada
bahasaFavorit.delete('Python');

console.log('Tag unik:', tagUnik);
console.log('Punya TypeScript:', bahasaFavorit.has('TypeScript'));
console.log('Ukuran Set:', bahasaFavorit.size);`,
      jsCode: `const tagKotor = ['react', 'ts', 'react', 'vite', 'ts', 'css'];

// Menghapus duplikat array dalam satu baris
const tagUnik = [...new Set(tagKotor)];

const bahasaFavorit = new Set(['TypeScript', 'Python']);
bahasaFavorit.add('Go');
bahasaFavorit.add('TypeScript'); // Diabaikan karena sudah ada
bahasaFavorit.delete('Python');

console.log('Tag unik:', tagUnik);
console.log('Punya TypeScript:', bahasaFavorit.has('TypeScript'));
console.log('Ukuran Set:', bahasaFavorit.size);`,
      defaultOutput: [
        'Tag unik: ["react", "ts", "vite", "css"]',
        'Punya TypeScript: true',
        'Ukuran Set: 2',
      ],
    },
    {
      id: 'map-kamus-data',
      title: 'Map: Kamus Key-Value Dinamis yang Teratur',
      explanation:
        'Berbeda dengan Object biasa, Map mengizinkan tipe apa pun sebagai key (angka, objek, boolean), memiliki properti .size langsung, dan dioptimalkan untuk tambah/hapus data dinamis.',
      tsCode: `const hargaTiket = new Map<string, number>();

hargaTiket.set('reguler', 50000);
hargaTiket.set('vip', 120000);
hargaTiket.set('vvip', 250000);

console.log('Harga VIP:', hargaTiket.get('vip'));
console.log('Ada tiket pelajar:', hargaTiket.has('pelajar'));
console.log('Jumlah tipe tiket:', hargaTiket.size);

for (const [tipe, harga] of hargaTiket) {
  console.log(\`Tiket \${tipe}: Rp\${harga.toLocaleString('id-ID')}\`);
}`,
      jsCode: `const hargaTiket = new Map();

hargaTiket.set('reguler', 50000);
hargaTiket.set('vip', 120000);
hargaTiket.set('vvip', 250000);

console.log('Harga VIP:', hargaTiket.get('vip'));
console.log('Ada tiket pelajar:', hargaTiket.has('pelajar'));
console.log('Jumlah tipe tiket:', hargaTiket.size);

for (const [tipe, harga] of hargaTiket) {
  console.log(\`Tiket \${tipe}: Rp\${harga.toLocaleString('id-ID')}\`);
}`,
      defaultOutput: [
        'Harga VIP: 120000',
        'Ada tiket pelajar: false',
        'Jumlah tipe tiket: 3',
        'Tiket reguler: Rp50.000',
        'Tiket vip: Rp120.000',
        'Tiket vvip: Rp250.000',
      ],
    },
  ],
};
