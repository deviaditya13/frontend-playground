import { CheatsheetModule } from '../types/cheatsheet';

export const dasarOperatorModule: CheatsheetModule = {
  id: 'dasar-operator',
  number: '01',
  title: 'Dasar & Operator',
  shortTitle: 'Dasar & Operator',
  summary:
    'Fondasi utama JavaScript dan TypeScript: deklarasi variabel dengan const dan let, anotasi tipe data primitif, operator aritmatika, perbandingan ketat (===), serta logika boolean.',
  keyPoints: [
    'Gunakan const secara default, dan let hanya jika nilai variabel perlu diubah ulang.',
    'Selalu prioritaskan perbandingan ketat (=== dan !==) daripada == untuk menghindari konversi tipe implisit.',
    'Di TypeScript, Type Inference otomatis menebak tipe variabel dari nilai awalnya.',
  ],
  examples: [
    {
      id: 'variabel-dan-tipe-data',
      title: 'Variabel (const, let) & Tipe Data Primitif',
      explanation:
        'const mencegah reassign referensi variabel, sedangkan let mengizinkan perubahan nilai. Di TypeScript, Anda dapat menulis anotasi tipe secara eksplisit atau membiarkannya terdeteksi otomatis.',
      tip: 'Hindari penggunaan var pada kode modern karena memiliki function-scope yang sering memicu bug.',
      tsCode: `const appName: string = 'KasirKita';
let totalItem: number = 3;
const isMember: boolean = true;

// Mengubah nilai variabel let
totalItem += 2;

// Union type untuk nilai yang bisa lebih dari satu tipe
let statusPembayaran: 'pending' | 'lunas' = 'pending';
statusPembayaran = 'lunas';

console.log('Aplikasi:', appName);
console.log('Total Item:', totalItem, '| Member:', isMember);
console.log('Status:', statusPembayaran);`,
      jsCode: `const appName = 'KasirKita';
let totalItem = 3;
const isMember = true;

// Mengubah nilai variabel let
totalItem += 2;

let statusPembayaran = 'pending';
statusPembayaran = 'lunas';

console.log('Aplikasi:', appName);
console.log('Total Item:', totalItem, '| Member:', isMember);
console.log('Status:', statusPembayaran);`,
      defaultOutput: [
        'Aplikasi: KasirKita',
        'Total Item: 5 | Member: true',
        'Status: lunas',
      ],
    },
    {
      id: 'operator-aritmatika',
      title: 'Operator Aritmatika & Assignment',
      explanation:
        'Selain operasi dasar (+, -, *, /), JavaScript menyediakan operator modulo (%) untuk sisa bagi, pangkat (**), serta operator penugasan singkat (+=, -=, *=).',
      tsCode: `const hargaSatuan: number = 25000;
const qty: number = 3;
const pajakPersen: number = 11;

const subtotal: number = hargaSatuan * qty;
const nilaiPajak: number = subtotal * (pajakPersen / 100);
let grandTotal: number = subtotal + nilaiPajak;

// Modulo (%) berguna untuk cek genap/ganjil
const sisaBagi: number = 10 % 3;
const kuadrat: number = 5 ** 2;

console.log('Subtotal:', subtotal);
console.log('Grand Total (+11%):', grandTotal);
console.log('10 % 3 =', sisaBagi, '| 5 ** 2 =', kuadrat);`,
      jsCode: `const hargaSatuan = 25000;
const qty = 3;
const pajakPersen = 11;

const subtotal = hargaSatuan * qty;
const nilaiPajak = subtotal * (pajakPersen / 100);
let grandTotal = subtotal + nilaiPajak;

// Modulo (%) berguna untuk cek genap/ganjil
const sisaBagi = 10 % 3;
const kuadrat = 5 ** 2;

console.log('Subtotal:', subtotal);
console.log('Grand Total (+11%):', grandTotal);
console.log('10 % 3 =', sisaBagi, '| 5 ** 2 =', kuadrat);`,
      defaultOutput: [
        'Subtotal: 75000',
        'Grand Total (+11%): 83250',
        '10 % 3 = 1 | 5 ** 2 = 25',
      ],
    },
    {
      id: 'perbandingan-dan-logika',
      title: 'Operator Perbandingan Ketat & Logika',
      explanation:
        'Operator === membandingkan nilai sekaligus tipe data. Operator logika && (AND), || (OR), dan ! (NOT) digunakan untuk menggabungkan beberapa kondisi.',
      tip: 'TypeScript langsung memperingatkan jika Anda membandingkan dua tipe yang berbeda dengan ===.',
      tsCode: `const angka: number = 10;
const teksAngka: string = '10';

// Perbandingan nilai & tipe (tanpa type coercion)
console.log('Strict equal (===):', Number(teksAngka) === angka);
console.log('Strict not equal (!==):', angka !== 5);

const umur: number = 21;
const punyaKTP: boolean = true;
const izinOrangTua: boolean = false;

const bolehMasuk: boolean = umur >= 18 && punyaKTP;
const aksesDarurat: boolean = punyaKTP || izinOrangTua;

console.log('Boleh masuk:', bolehMasuk);
console.log('Akses darurat:', aksesDarurat);
console.log('Negasi (!punyaKTP):', !punyaKTP);`,
      jsCode: `const angka = 10;
const teksAngka = '10';

// == melakukan konversi tipe (rawan bug), selalu pilih ===
console.log('Loose equal (==):', teksAngka == angka);
console.log('Strict equal (===):', teksAngka === angka);

const umur = 21;
const punyaKTP = true;
const izinOrangTua = false;

const bolehMasuk = umur >= 18 && punyaKTP;
const aksesDarurat = punyaKTP || izinOrangTua;

console.log('Boleh masuk:', bolehMasuk);
console.log('Akses darurat:', aksesDarurat);
console.log('Negasi (!punyaKTP):', !punyaKTP);`,
      defaultOutput: [
        'Strict equal (===): true',
        'Strict not equal (!==): true',
        'Boleh masuk: true',
        'Akses darurat: true',
        'Negasi (!punyaKTP): false',
      ],
    },
    {
      id: 'typeof-dan-konversi',
      title: 'Pengecekan Tipe (typeof) & Konversi Eksplisit',
      explanation:
        'Gunakan typeof untuk memeriksa tipe primitif saat runtime, dan fungsi Number(), String(), atau Boolean() untuk konversi tipe secara sadar dan aman.',
      tsCode: `const inputHarga: string = '150000';
const hargaNumerik: number = Number(inputHarga);
const labelHarga: string = String(hargaNumerik);

const nilaiKosong: string = '';
const nilaiTerisi: string = 'Halo';

console.log('typeof inputHarga:', typeof inputHarga);
console.log('typeof hargaNumerik:', typeof hargaNumerik);
console.log('Boolean(""):', Boolean(nilaiKosong));
console.log('Boolean("Halo"):', Boolean(nilaiTerisi));
console.log('Number.isNaN(Number("abc")):', Number.isNaN(Number('abc')));`,
      jsCode: `const inputHarga = '150000';
const hargaNumerik = Number(inputHarga);
const labelHarga = String(hargaNumerik);

const nilaiKosong = '';
const nilaiTerisi = 'Halo';

console.log('typeof inputHarga:', typeof inputHarga);
console.log('typeof hargaNumerik:', typeof hargaNumerik);
console.log('Boolean(""):', Boolean(nilaiKosong));
console.log('Boolean("Halo"):', Boolean(nilaiTerisi));
console.log('Number.isNaN(Number("abc")):', Number.isNaN(Number('abc')));`,
      defaultOutput: [
        'typeof inputHarga: string',
        'typeof hargaNumerik: number',
        'Boolean(""): false',
        'Boolean("Halo"): true',
        'Number.isNaN(Number("abc")): true',
      ],
    },
  ],
};
