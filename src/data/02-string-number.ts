import { CheatsheetModule } from '../types/cheatsheet';

export const stringNumberModule: CheatsheetModule = {
  id: 'string-number',
  number: '02',
  title: 'String & Number',
  shortTitle: 'String & Number',
  summary:
    'Teknik manipulasi teks (template literal, trim, split, replaceAll, slice) serta pengolahan angka, pembulatan presisi, dan pemformatan mata uang lokal menggunakan Intl.NumberFormat.',
  keyPoints: [
    'Template literal (`...`) mempermudah interpolasi variabel dan penulisan string multi-baris.',
    'Method string bersifat immutable: selalu mengembalikan string baru tanpa mengubah string asli.',
    'Gunakan Intl.NumberFormat untuk memformat rupiah atau ribuan dengan akurat tanpa regex rumit.',
  ],
  examples: [
    {
      id: 'template-literal-dan-case',
      title: 'Template Literal & Pembersihan Teks',
      explanation:
        'Kombinasikan backtick (`) untuk menyisipkan ekspresi langsung di dalam teks bersama trim(), toLowerCase(), dan toUpperCase() untuk menormalkan input pengguna.',
      tsCode: `const rawEmail: string = '  Budi.Santoso@Example.COM  ';
const emailBersih: string = rawEmail.trim().toLowerCase();

const namaDepan: string = 'Budi';
const jumlahPesanan: number = 4;

const pesan: string = \`Halo \${namaDepan.toUpperCase()}, Anda memiliki \${jumlahPesanan} pesanan aktif (\${emailBersih}).\`;

console.log('Email bersih:', emailBersih);
console.log('Pesan:', pesan);
console.log('Panjang email:', emailBersih.length);`,
      jsCode: `const rawEmail = '  Budi.Santoso@Example.COM  ';
const emailBersih = rawEmail.trim().toLowerCase();

const namaDepan = 'Budi';
const jumlahPesanan = 4;

const pesan = \`Halo \${namaDepan.toUpperCase()}, Anda memiliki \${jumlahPesanan} pesanan aktif (\${emailBersih}).\`;

console.log('Email bersih:', emailBersih);
console.log('Pesan:', pesan);
console.log('Panjang email:', emailBersih.length);`,
      defaultOutput: [
        'Email bersih: budi.santoso@example.com',
        'Pesan: Halo BUDI, Anda memiliki 4 pesanan aktif (budi.santoso@example.com).',
        'Panjang email: 24',
      ],
    },
    {
      id: 'pencarian-dan-pemotongan-string',
      title: 'Pencarian, Split, Replace & Slice String',
      explanation:
        'Periksa kemunculan kata dengan includes(), ubah kalimat menjadi array kata dengan split(), ganti seluruh kemunculan dengan replaceAll(), dan potong substring dengan slice().',
      tsCode: `const judulArtikel: string = 'Belajar TypeScript Dasar untuk Pemula';

const adaKataTS: boolean = judulArtikel.toLowerCase().includes('typescript');
const slugUrl: string = judulArtikel.toLowerCase().replaceAll(' ', '-');
const daftarKata: string[] = judulArtikel.split(' ');
const potonganAwal: string = judulArtikel.slice(0, 18) + '...';

console.log('Mengandung TypeScript:', adaKataTS);
console.log('Slug URL:', slugUrl);
console.log('Jumlah kata:', daftarKata.length);
console.log('Preview:', potonganAwal);`,
      jsCode: `const judulArtikel = 'Belajar TypeScript Dasar untuk Pemula';

const adaKataTS = judulArtikel.toLowerCase().includes('typescript');
const slugUrl = judulArtikel.toLowerCase().replaceAll(' ', '-');
const daftarKata = judulArtikel.split(' ');
const potonganAwal = judulArtikel.slice(0, 18) + '...';

console.log('Mengandung TypeScript:', adaKataTS);
console.log('Slug URL:', slugUrl);
console.log('Jumlah kata:', daftarKata.length);
console.log('Preview:', potonganAwal);`,
      defaultOutput: [
        'Mengandung TypeScript: true',
        'Slug URL: belajar-typescript-dasar-untuk-pemula',
        'Jumlah kata: 5',
        'Preview: Belajar TypeScript...',
      ],
    },
    {
      id: 'parsing-dan-pembulatan-number',
      title: 'Parsing Angka, Math & Pembulatan Desimal',
      explanation:
        'Gunakan parseInt/parseFloat untuk mengekstrak angka dari teks, objek Math untuk pembulatan, serta toFixed() untuk membatasi angka di belakang koma.',
      tip: 'toFixed() mengembalikan string. Bungkus kembali dengan Number() jika masih ingin dihitung secara matematis.',
      tsCode: `const lebarTeks: string = '1440px';
const rasioTeks: string = '16.85%';

const lebar: number = parseInt(lebarTeks, 10);
const rasio: number = parseFloat(rasioTeks);

const nilaiMentah: number = 87.6489;

console.log('parseInt("1440px"):', lebar);
console.log('parseFloat("16.85%"):', rasio);
console.log('Math.round:', Math.round(nilaiMentah));
console.log('Math.floor:', Math.floor(nilaiMentah));
console.log('Math.ceil:', Math.ceil(nilaiMentah));
console.log('2 desimal:', Number(nilaiMentah.toFixed(2)));`,
      jsCode: `const lebarTeks = '1440px';
const rasioTeks = '16.85%';

const lebar = parseInt(lebarTeks, 10);
const rasio = parseFloat(rasioTeks);

const nilaiMentah = 87.6489;

console.log('parseInt("1440px"):', lebar);
console.log('parseFloat("16.85%"):', rasio);
console.log('Math.round:', Math.round(nilaiMentah));
console.log('Math.floor:', Math.floor(nilaiMentah));
console.log('Math.ceil:', Math.ceil(nilaiMentah));
console.log('2 desimal:', Number(nilaiMentah.toFixed(2)));`,
      defaultOutput: [
        'parseInt("1440px"): 1440',
        'parseFloat("16.85%"): 16.85',
        'Math.round: 88',
        'Math.floor: 87',
        'Math.ceil: 88',
        '2 desimal: 87.65',
      ],
    },
    {
      id: 'format-mata-uang-dan-pad',
      title: 'Format Rupiah (Intl) & Padding Kode',
      explanation:
        'API bawaan Intl.NumberFormat menghasilkan format mata uang dan angka sesuai lokal Indonesia, sementara padStart() sangat praktis untuk menformat nomor urut invoice atau jam.',
      tsCode: `const totalBelanja: number = 1450000;

const formatRupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
}).format(totalBelanja);

const nomorUrut: number = 42;
const kodeInvoice: string = 'INV-' + String(nomorUrut).padStart(5, '0');

console.log('Format IDR:', formatRupiah);
console.log('Kode Invoice:', kodeInvoice);`,
      jsCode: `const totalBelanja = 1450000;

const formatRupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
}).format(totalBelanja);

const nomorUrut = 42;
const kodeInvoice = 'INV-' + String(nomorUrut).padStart(5, '0');

console.log('Format IDR:', formatRupiah);
console.log('Kode Invoice:', kodeInvoice);`,
      defaultOutput: [
        'Format IDR: Rp 1.450.000',
        'Kode Invoice: INV-00042',
      ],
    },
  ],
};
