import { CheatsheetModule } from '../types/cheatsheet';

export const conditionModule: CheatsheetModule = {
  id: 'condition',
  number: '03',
  title: 'Condition (if-else, switch, ternary)',
  shortTitle: 'Condition',
  summary:
    'Mengontrol alur eksekusi program berdasarkan kondisi menggunakan percabangan if-else, guard clause (early return), switch-case untuk nilai diskrit, dan operator ternary untuk ekspresi ringkas.',
  keyPoints: [
    'Gunakan guard clause (return lebih awal) untuk menghindari if-else bersarang yang dalam.',
    'Switch cocok untuk membandingkan satu nilai terhadap banyak kemungkinan literal yang jelas.',
    'Ternary (? :) ideal untuk assignment sederhana atau kondisi UI di JSX, bukan untuk logika bertingkat.',
  ],
  examples: [
    {
      id: 'if-else-bertingkat',
      title: 'Percabangan if / else if / else',
      explanation:
        'Struktur paling fleksibel untuk mengevaluasi rentang nilai atau kondisi logika majemuk secara berurutan dari atas ke bawah.',
      tsCode: `const skorUjian: number = 84;
let predikat: string;

if (skorUjian >= 90) {
  predikat = 'A (Sangat Baik)';
} else if (skorUjian >= 80) {
  predikat = 'B (Baik)';
} else if (skorUjian >= 70) {
  predikat = 'C (Cukup)';
} else {
  predikat = 'D (Perlu Perbaikan)';
}

console.log('Skor:', skorUjian);
console.log('Predikat:', predikat);`,
      jsCode: `const skorUjian = 84;
let predikat;

if (skorUjian >= 90) {
  predikat = 'A (Sangat Baik)';
} else if (skorUjian >= 80) {
  predikat = 'B (Baik)';
} else if (skorUjian >= 70) {
  predikat = 'C (Cukup)';
} else {
  predikat = 'D (Perlu Perbaikan)';
}

console.log('Skor:', skorUjian);
console.log('Predikat:', predikat);`,
      defaultOutput: ['Skor: 84', 'Predikat: B (Baik)'],
    },
    {
      id: 'guard-clause-early-return',
      title: 'Guard Clause (Early Return) yang Bersih',
      explanation:
        'Alih-alih membungkus seluruh kode di dalam blok else, tangani kasus error atau batas di awal fungsi lalu langsung return.',
      tip: 'Pola ini membuat fungsi jauh lebih mudah dibaca dan menjaga indentasi tetap datar.',
      tsCode: `interface Pengguna {
  aktif: boolean;
  saldo: number;
}

function prosesCheckout(user: Pengguna | null, total: number): string {
  if (!user) return 'Gagal: Pengguna belum login';
  if (!user.aktif) return 'Gagal: Akun dinonaktifkan';
  if (user.saldo < total) return 'Gagal: Saldo tidak mencukupi';

  return \`Berhasil: Pembayaran Rp\${total} diproses\`;
}

console.log(prosesCheckout(null, 50000));
console.log(prosesCheckout({ aktif: true, saldo: 30000 }, 50000));
console.log(prosesCheckout({ aktif: true, saldo: 120000 }, 50000));`,
      jsCode: `function prosesCheckout(user, total) {
  if (!user) return 'Gagal: Pengguna belum login';
  if (!user.aktif) return 'Gagal: Akun dinonaktifkan';
  if (user.saldo < total) return 'Gagal: Saldo tidak mencukupi';

  return \`Berhasil: Pembayaran Rp\${total} diproses\`;
}

console.log(prosesCheckout(null, 50000));
console.log(prosesCheckout({ aktif: true, saldo: 30000 }, 50000));
console.log(prosesCheckout({ aktif: true, saldo: 120000 }, 50000));`,
      defaultOutput: [
        'Gagal: Pengguna belum login',
        'Gagal: Saldo tidak mencukupi',
        'Berhasil: Pembayaran Rp50000 diproses',
      ],
    },
    {
      id: 'switch-case-dan-exhaustiveness',
      title: 'Switch-Case untuk Status & Peran',
      explanation:
        'switch membandingkan satu ekspresi menggunakan kesetaraan ketat (===). Jangan lupa menuliskan break (atau langsung return dalam fungsi) agar eksekusi tidak jatuh ke case berikutnya.',
      tsCode: `type RolePengguna = 'admin' | 'editor' | 'viewer';

function getHakAkses(role: RolePengguna): string {
  switch (role) {
    case 'admin':
      return 'Akses penuh: kelola sistem dan pengguna';
    case 'editor':
      return 'Akses tulis: buat dan sunting konten';
    case 'viewer':
      return 'Akses baca: hanya melihat dokumen';
    default:
      return 'Akses tidak dikenal';
  }
}

console.log('admin ->', getHakAkses('admin'));
console.log('editor ->', getHakAkses('editor'));`,
      jsCode: `function getHakAkses(role) {
  switch (role) {
    case 'admin':
      return 'Akses penuh: kelola sistem dan pengguna';
    case 'editor':
      return 'Akses tulis: buat dan sunting konten';
    case 'viewer':
      return 'Akses baca: hanya melihat dokumen';
    default:
      return 'Akses tidak dikenal';
  }
}

console.log('admin ->', getHakAkses('admin'));
console.log('editor ->', getHakAkses('editor'));`,
      defaultOutput: [
        'admin -> Akses penuh: kelola sistem dan pengguna',
        'editor -> Akses tulis: buat dan sunting konten',
      ],
    },
    {
      id: 'operator-ternary',
      title: 'Operator Ternary & Truthy/Falsy',
      explanation:
        'Operator ternary (kondisi ? nilaiBenar : nilaiSalah) sangat ringkas untuk menentukan nilai variabel dalam satu baris ekspresi.',
      tsCode: `const stokBarang: number = 0;
const isOnline: boolean = true;

const labelStok: string = stokBarang > 0 ? \`Tersedia (\${stokBarang})\` : 'Stok Habis';
const statusKoneksi: string = isOnline ? 'Terhubung' : 'Terputus';

// Nilai falsy di JS: false, 0, '', null, undefined, NaN
const namaTampilan: string = '' ? 'Ada Nama' : 'Pengguna Tamu';

console.log('Stok:', labelStok);
console.log('Koneksi:', statusKoneksi);
console.log('Nama:', namaTampilan);`,
      jsCode: `const stokBarang = 0;
const isOnline = true;

const labelStok = stokBarang > 0 ? \`Tersedia (\${stokBarang})\` : 'Stok Habis';
const statusKoneksi = isOnline ? 'Terhubung' : 'Terputus';

// Nilai falsy di JS: false, 0, '', null, undefined, NaN
const namaTampilan = '' ? 'Ada Nama' : 'Pengguna Tamu';

console.log('Stok:', labelStok);
console.log('Koneksi:', statusKoneksi);
console.log('Nama:', namaTampilan);`,
      defaultOutput: [
        'Stok: Stok Habis',
        'Koneksi: Terhubung',
        'Nama: Pengguna Tamu',
      ],
    },
  ],
};
