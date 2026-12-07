import { CheatsheetModule } from '../types/cheatsheet';

export const objectModule: CheatsheetModule = {
  id: 'object',
  number: '08',
  title: 'Object (destructuring, Object.keys/values/entries)',
  shortTitle: 'Object',
  summary:
    'Pola kerja dengan struktur data Object: mengekstrak properti dengan destructuring, menggabungkan & memperbarui properti secara immutable via spread, serta mengiterasi isi objek menggunakan Object.keys, Object.values, dan Object.entries.',
  keyPoints: [
    'Object destructuring mendukung alias nama variabel dan nilai default sekaligus.',
    'Spread operator ({ ...obj, propertiBaru }) adalah standar untuk update immutable tanpa mengubah objek asli.',
    'Object.entries() mengubah objek menjadi array pasangan [key, value] sehingga bisa diproses dengan map() atau filter().',
  ],
  examples: [
    {
      id: 'object-destructuring',
      title: 'Object Destructuring, Alias & Nested Extract',
      explanation:
        'Ambil properti yang diperlukan langsung ke dalam variabel lokal, lengkapi dengan nilai default jika properti berpotensi undefined atau ganti nama variabel dengan titik dua (:).',
      tsCode: `interface Profil {
  nama: string;
  email: string;
  tema?: string;
  alamat: { kota: string; kodePos: string };
}

const profil: Profil = {
  nama: 'Nadia Putri',
  email: 'nadia@dev.id',
  alamat: { kota: 'Bandung', kodePos: '40115' },
};

const {
  nama,
  email: emailKerja,
  tema = 'terang',
  alamat: { kota },
} = profil;

console.log('Nama:', nama);
console.log('Email Kerja:', emailKerja);
console.log('Tema default:', tema);
console.log('Kota:', kota);`,
      jsCode: `const profil = {
  nama: 'Nadia Putri',
  email: 'nadia@dev.id',
  alamat: { kota: 'Bandung', kodePos: '40115' },
};

const {
  nama,
  email: emailKerja,
  tema = 'terang',
  alamat: { kota },
} = profil;

console.log('Nama:', nama);
console.log('Email Kerja:', emailKerja);
console.log('Tema default:', tema);
console.log('Kota:', kota);`,
      defaultOutput: [
        'Nama: Nadia Putri',
        'Email Kerja: nadia@dev.id',
        'Tema default: terang',
        'Kota: Bandung',
      ],
    },
    {
      id: 'spread-update-object',
      title: 'Pembaruan Object Immutable & Shorthand Property',
      explanation:
        'Gunakan spread operator untuk menyalin seluruh properti lama lalu menimpa properti tertentu. Manfaatkan shorthand { nama, umur } ketika nama key dan nama variabel sama.',
      tip: 'Spread melakukan shallow copy: untuk nested object di dalamnya, lakukan spread pada level properti bersarang tersebut juga.',
      tsCode: `interface Pengaturan {
  notifikasi: boolean;
  bahasa: 'id' | 'en';
  batasHalaman: number;
}

const bawaan: Pengaturan = {
  notifikasi: true,
  bahasa: 'id',
  batasHalaman: 10,
};

const pembaruan: Pengaturan = {
  ...bawaan,
  batasHalaman: 25,
};

const versi = '2.1';
const info = { versi, siapProduksi: true };

console.log('Bawaan:', bawaan);
console.log('Pembaruan:', pembaruan);
console.log('Shorthand:', info);`,
      jsCode: `const bawaan = {
  notifikasi: true,
  bahasa: 'id',
  batasHalaman: 10,
};

const pembaruan = {
  ...bawaan,
  batasHalaman: 25,
};

const versi = '2.1';
const info = { versi, siapProduksi: true };

console.log('Bawaan:', bawaan);
console.log('Pembaruan:', pembaruan);
console.log('Shorthand:', info);`,
      defaultOutput: [
        'Bawaan: {"notifikasi":true,"bahasa":"id","batasHalaman":10}',
        'Pembaruan: {"notifikasi":true,"bahasa":"id","batasHalaman":25}',
        'Shorthand: {"versi":"2.1","siapProduksi":true}',
      ],
    },
    {
      id: 'object-keys-values-entries',
      title: 'Object.keys(), Object.values() & Object.entries()',
      explanation:
        'Tiga method statis esensial untuk mengubah struktur Object menjadi Array agar mudah dihitung, disaring, atau dirender sebagai daftar.',
      tsCode: `const pengeluaran: Record<string, number> = {
  sewaServer: 350000,
  domain: 180000,
  cdn: 120000,
};

const daftarPos = Object.keys(pengeluaran);
const daftarNominal = Object.values(pengeluaran);
const totalBiaya = daftarNominal.reduce((a, b) => a + b, 0);

const ringkasan = Object.entries(pengeluaran).map(
  ([pos, nilai]) => \`\${pos}: Rp\${nilai.toLocaleString('id-ID')}\`
);

console.log('Keys:', daftarPos);
console.log('Total Biaya:', totalBiaya);
console.log('Ringkasan:', ringkasan);`,
      jsCode: `const pengeluaran = {
  sewaServer: 350000,
  domain: 180000,
  cdn: 120000,
};

const daftarPos = Object.keys(pengeluaran);
const daftarNominal = Object.values(pengeluaran);
const totalBiaya = daftarNominal.reduce((a, b) => a + b, 0);

const ringkasan = Object.entries(pengeluaran).map(
  ([pos, nilai]) => \`\${pos}: Rp\${nilai.toLocaleString('id-ID')}\`
);

console.log('Keys:', daftarPos);
console.log('Total Biaya:', totalBiaya);
console.log('Ringkasan:', ringkasan);`,
      defaultOutput: [
        'Keys: ["sewaServer", "domain", "cdn"]',
        'Total Biaya: 650000',
        'Ringkasan: ["sewaServer: Rp350.000", "domain: Rp180.000", "cdn: Rp120.000"]',
      ],
    },
    {
      id: 'object-fromentries-dan-ts-utility',
      title: 'Object.fromEntries() & TypeScript Utility Types',
      explanation:
        'Object.fromEntries() adalah kebalikan dari Object.entries(): mengubah array pasangan [key, value] kembali menjadi object. Di TypeScript, Pick dan Omit sangat sering dipakai untuk menyusun tipe baru.',
      tsCode: `interface Karyawan {
  id: number;
  nama: string;
  gaji: number;
}

type PublikKaryawan = Omit<Karyawan, 'gaji'>;

const kartuNama: PublikKaryawan = { id: 101, nama: 'Bagus Pratama' };

const skorMentah: Record<string, number> = { alice: 72, bob: 95, cindy: 88 };

// Saring objek untuk nilai >= 80 lalu bentuk ulang menjadi objek baru
const lolosSeleksi = Object.fromEntries(
  Object.entries(skorMentah).filter(([, nilai]) => nilai >= 80)
);

console.log('Publik:', kartuNama);
console.log('Lolos Seleksi:', lolosSeleksi);`,
      jsCode: `const kartuNama = { id: 101, nama: 'Bagus Pratama' };

const skorMentah = { alice: 72, bob: 95, cindy: 88 };

// Saring objek untuk nilai >= 80 lalu bentuk ulang menjadi objek baru
const lolosSeleksi = Object.fromEntries(
  Object.entries(skorMentah).filter(([, nilai]) => nilai >= 80)
);

console.log('Publik:', kartuNama);
console.log('Lolos Seleksi:', lolosSeleksi);`,
      defaultOutput: [
        'Publik: {"id":101,"nama":"Bagus Pratama"}',
        'Lolos Seleksi: {"bob":95,"cindy":88}',
      ],
    },
  ],
};
