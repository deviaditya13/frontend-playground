import { CheatsheetModule } from '../types/cheatsheet';

export const functionModule: CheatsheetModule = {
  id: 'function',
  number: '05',
  title: 'Function (regular, arrow, parameter, rest/spread)',
  shortTitle: 'Function',
  summary:
    'Membuat fungsi modular menggunakan function declaration, arrow function yang ringkas, default parameter, rest parameter (...args), spread argument, hingga generic function di TypeScript.',
  keyPoints: [
    'Function declaration mengalami hoisting (bisa dipanggil sebelum baris deklarasi), sedangkan arrow function tidak.',
    'Arrow function tidak memiliki konteks this sendiri—sangat cocok untuk callback di React dan array methods.',
    'Rest parameter (...items) mengumpulkan banyak argumen menjadi satu array; spread (...arr) memecah array menjadi argumen terpisah.',
  ],
  examples: [
    {
      id: 'regular-vs-arrow',
      title: 'Regular Function vs Arrow Function',
      explanation:
        'Function declaration cocok untuk fungsi utama atau helper tingkat atas. Arrow function menawarkan sintaks ringkas dengan implicit return untuk ekspresi satu baris.',
      tsCode: `// Function Declaration
function hitungLuasPersegi(sisi: number): number {
  return sisi * sisi;
}

// Arrow Function dengan implicit return
const hitungKeliling = (sisi: number): number => 4 * sisi;

// Arrow Function mengembalikan object (bungkus dengan tanda kurung)
const buatUser = (nama: string, peran: string) => ({
  nama,
  peran,
  aktif: true,
});

console.log('Luas (sisi 6):', hitungLuasPersegi(6));
console.log('Keliling (sisi 6):', hitungKeliling(6));
console.log('User:', buatUser('Rina', 'Frontend'));`,
      jsCode: `// Function Declaration
function hitungLuasPersegi(sisi) {
  return sisi * sisi;
}

// Arrow Function dengan implicit return
const hitungKeliling = (sisi) => 4 * sisi;

// Arrow Function mengembalikan object (bungkus dengan tanda kurung)
const buatUser = (nama, peran) => ({
  nama,
  peran,
  aktif: true,
});

console.log('Luas (sisi 6):', hitungLuasPersegi(6));
console.log('Keliling (sisi 6):', hitungKeliling(6));
console.log('User:', buatUser('Rina', 'Frontend'));`,
      defaultOutput: [
        'Luas (sisi 6): 36',
        'Keliling (sisi 6): 24',
        'User: {"nama":"Rina","peran":"Frontend","aktif":true}',
      ],
    },
    {
      id: 'default-dan-optional-parameter',
      title: 'Default & Optional Parameter',
      explanation:
        'Berikan nilai bawaan langsung pada parameter agar fungsi tetap berjalan ketika argumen tidak dikirim. Di TypeScript, tambahkan tanda ? untuk menandai parameter opsional.',
      tsCode: `function formatSapaan(
  nama: string,
  salam: string = 'Selamat pagi',
  gelar?: string
): string {
  const namaLengkap = gelar ? \`\${gelar} \${nama}\` : nama;
  return \`\${salam}, \${namaLengkap}!\`;
}

console.log(formatSapaan('Dewi'));
console.log(formatSapaan('Andi', 'Halo'));
console.log(formatSapaan('Surya', 'Selamat malam', 'Dr.'));`,
      jsCode: `function formatSapaan(nama, salam = 'Selamat pagi', gelar) {
  const namaLengkap = gelar ? \`\${gelar} \${nama}\` : nama;
  return \`\${salam}, \${namaLengkap}!\`;
}

console.log(formatSapaan('Dewi'));
console.log(formatSapaan('Andi', 'Halo'));
console.log(formatSapaan('Surya', 'Selamat malam', 'Dr.'));`,
      defaultOutput: [
        'Selamat pagi, Dewi!',
        'Halo, Andi!',
        'Selamat malam, Dr. Surya!',
      ],
    },
    {
      id: 'rest-dan-spread',
      title: 'Rest Parameter & Spread Operator',
      explanation:
        'Rest parameter (...angka) menerima jumlah argumen tak terbatas sebagai array di parameter fungsi. Sebaliknya, spread (...daftar) menyebarkan elemen array saat pemanggilan fungsi.',
      tsCode: `// Rest parameter: mengumpulkan argumen ke dalam array
function hitungTotal(diskon: number, ...hargaBarang: number[]): number {
  const subtotal = hargaBarang.reduce((acc, val) => acc + val, 0);
  return subtotal - diskon;
}

const keranjang: number[] = [45000, 30000, 25000];

// Spread operator: memecah array menjadi argumen terpisah
const totalBayar = hitungTotal(10000, ...keranjang);
const hargaTertinggi = Math.max(...keranjang);

console.log('Total Bayar:', totalBayar);
console.log('Harga Tertinggi:', hargaTertinggi);`,
      jsCode: `// Rest parameter: mengumpulkan argumen ke dalam array
function hitungTotal(diskon, ...hargaBarang) {
  const subtotal = hargaBarang.reduce((acc, val) => acc + val, 0);
  return subtotal - diskon;
}

const keranjang = [45000, 30000, 25000];

// Spread operator: memecah array menjadi argumen terpisah
const totalBayar = hitungTotal(10000, ...keranjang);
const hargaTertinggi = Math.max(...keranjang);

console.log('Total Bayar:', totalBayar);
console.log('Harga Tertinggi:', hargaTertinggi);`,
      defaultOutput: ['Total Bayar: 90000', 'Harga Tertinggi: 45000'],
    },
    {
      id: 'callback-dan-generics',
      title: 'Higher-Order Function & TypeScript Generics',
      explanation:
        'Fungsi di JavaScript adalah first-class citizen sehingga dapat dikirim sebagai argumen (callback). Dengan Generics (<T>), fungsi TypeScript tetap type-safe untuk berbagai tipe data.',
      tsCode: `function ambilElemenPertama<T>(items: T[]): T | undefined {
  return items[0];
}

function terapkanTransformasi(
  angka: number[],
  operasi: (n: number) => number
): number[] {
  return angka.map(operasi);
}

const namaPertama = ambilElemenPertama(['Ani', 'Budi', 'Citra']);
const angkaPertama = ambilElemenPertama([10, 20, 30]);
const hasilKaliDua = terapkanTransformasi([2, 4, 6], (x) => x * 2);

console.log('Nama pertama:', namaPertama);
console.log('Angka pertama:', angkaPertama);
console.log('Dikali dua:', hasilKaliDua);`,
      jsCode: `function ambilElemenPertama(items) {
  return items[0];
}

function terapkanTransformasi(angka, operasi) {
  return angka.map(operasi);
}

const namaPertama = ambilElemenPertama(['Ani', 'Budi', 'Citra']);
const angkaPertama = ambilElemenPertama([10, 20, 30]);
const hasilKaliDua = terapkanTransformasi([2, 4, 6], (x) => x * 2);

console.log('Nama pertama:', namaPertama);
console.log('Angka pertama:', angkaPertama);
console.log('Dikali dua:', hasilKaliDua);`,
      defaultOutput: [
        'Nama pertama: Ani',
        'Angka pertama: 10',
        'Dikali dua: [4, 8, 12]',
      ],
    },
  ],
};
