import { CheatsheetModule } from '../types/cheatsheet';

export const loopingModule: CheatsheetModule = {
  id: 'looping',
  number: '04',
  title: 'Looping (for, while, for...of, for...in)',
  shortTitle: 'Looping',
  summary:
    'Berbagai teknik perulangan untuk mengiterasi rentang angka, kondisi dinamis, elemen array, hingga properti objek, lengkap dengan kontrol break dan continue.',
  keyPoints: [
    'Gunakan for...of untuk mengambil nilai elemen Array, String, Set, atau Map secara langsung.',
    'Gunakan for...in khusus untuk mengiterasi key (properti) pada sebuah Object.',
    'break menghentikan loop sepenuhnya, sedangkan continue melompati iterasi saat ini ke iterasi berikutnya.',
  ],
  examples: [
    {
      id: 'for-loop-klasik',
      title: 'For Loop Klasik & Kontrol break / continue',
      explanation:
        'Cocok ketika Anda membutuhkan kontrol penuh atas indeks awal, kondisi berhenti, dan langkah perubahan (increment/decrement), atau ingin menghentikan loop lebih awal.',
      tsCode: `const daftarNilai: number[] = [75, -1, 90, 62, 100, 85];
const nilaiValid: number[] = [];

for (let i = 0; i < daftarNilai.length; i++) {
  const nilai = daftarNilai[i];

  // Lewati data rusak (-1)
  if (nilai < 0) continue;

  nilaiValid.push(nilai);

  // Berhenti jika menemukan nilai sempurna 100
  if (nilai === 100) {
    console.log('Nilai 100 ditemukan pada indeks ke-' + i);
    break;
  }
}

console.log('Nilai terkumpul:', nilaiValid);`,
      jsCode: `const daftarNilai = [75, -1, 90, 62, 100, 85];
const nilaiValid = [];

for (let i = 0; i < daftarNilai.length; i++) {
  const nilai = daftarNilai[i];

  // Lewati data rusak (-1)
  if (nilai < 0) continue;

  nilaiValid.push(nilai);

  // Berhenti jika menemukan nilai sempurna 100
  if (nilai === 100) {
    console.log('Nilai 100 ditemukan pada indeks ke-' + i);
    break;
  }
}

console.log('Nilai terkumpul:', nilaiValid);`,
      defaultOutput: [
        'Nilai 100 ditemukan pada indeks ke-4',
        'Nilai terkumpul: [75, 90, 62, 100]',
      ],
    },
    {
      id: 'while-dan-do-while',
      title: 'While & Do-While Loop',
      explanation:
        'while mengevaluasi kondisi sebelum blok dijalankan, cocok saat jumlah iterasi belum diketahui. do...while menjamin kode dieksekusi minimal satu kali sebelum kondisi dicek.',
      tip: 'Pastikan kondisi di dalam while selalu bergerak menuju false agar tidak terjadi infinite loop.',
      tsCode: `let sisaSaldo: number = 100000;
const biayaTransaksi: number = 35000;
let jumlahTransaksi: number = 0;

while (sisaSaldo >= biayaTransaksi) {
  sisaSaldo -= biayaTransaksi;
  jumlahTransaksi++;
}

console.log('Transaksi berhasil:', jumlahTransaksi);
console.log('Sisa saldo:', sisaSaldo);

let percobaan: number = 0;
do {
  percobaan++;
  console.log('Percobaan koneksi ke-' + percobaan);
} while (percobaan < 2);`,
      jsCode: `let sisaSaldo = 100000;
const biayaTransaksi = 35000;
let jumlahTransaksi = 0;

while (sisaSaldo >= biayaTransaksi) {
  sisaSaldo -= biayaTransaksi;
  jumlahTransaksi++;
}

console.log('Transaksi berhasil:', jumlahTransaksi);
console.log('Sisa saldo:', sisaSaldo);

let percobaan = 0;
do {
  percobaan++;
  console.log('Percobaan koneksi ke-' + percobaan);
} while (percobaan < 2);`,
      defaultOutput: [
        'Transaksi berhasil: 2',
        'Sisa saldo: 30000',
        'Percobaan koneksi ke-1',
        'Percobaan koneksi ke-2',
      ],
    },
    {
      id: 'for-of-iterable',
      title: 'for...of untuk Array, String & entries()',
      explanation:
        'Cara paling bersih dan modern untuk membaca setiap item dari iterable (Array, String, Set, Map). Padukan dengan .entries() jika Anda tetap butuh indeksnya.',
      tsCode: `const bahasa: string[] = ['TypeScript', 'JavaScript', 'Rust'];

for (const item of bahasa) {
  console.log('Bahasa:', item);
}

// Mengambil indeks sekaligus nilai dengan .entries()
for (const [index, nama] of bahasa.entries()) {
  console.log(\`#\${index + 1}: \${nama}\`);
}`,
      jsCode: `const bahasa = ['TypeScript', 'JavaScript', 'Rust'];

for (const item of bahasa) {
  console.log('Bahasa:', item);
}

// Mengambil indeks sekaligus nilai dengan .entries()
for (const [index, nama] of bahasa.entries()) {
  console.log(\`#\${index + 1}: \${nama}\`);
}`,
      defaultOutput: [
        'Bahasa: TypeScript',
        'Bahasa: JavaScript',
        'Bahasa: Rust',
        '#1: TypeScript',
        '#2: JavaScript',
        '#3: Rust',
      ],
    },
    {
      id: 'for-in-object',
      title: 'for...in untuk Properti Object',
      explanation:
        'for...in mengiterasi setiap nama properti (key) yang dapat dienumerasi pada sebuah object. Di TypeScript, tipe key perlu disesuaikan dengan keyof agar akses properti tetap aman.',
      tsCode: `interface Konfigurasi {
  host: string;
  port: number;
  ssl: boolean;
}

const config: Konfigurasi = {
  host: 'localhost',
  port: 3000,
  ssl: false,
};

for (const key in config) {
  const prop = key as keyof Konfigurasi;
  console.log(\`\${prop}: \${config[prop]}\`);
}`,
      jsCode: `const config = {
  host: 'localhost',
  port: 3000,
  ssl: false,
};

for (const key in config) {
  console.log(\`\${key}: \${config[key]}\`);
}`,
      defaultOutput: ['host: localhost', 'port: 3000', 'ssl: false'],
    },
  ],
};
