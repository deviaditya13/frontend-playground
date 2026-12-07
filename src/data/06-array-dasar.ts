import { CheatsheetModule } from '../types/cheatsheet';

export const arrayDasarModule: CheatsheetModule = {
  id: 'array-dasar',
  number: '06',
  title: 'Array Dasar (push, pop, splice, slice, dll)',
  shortTitle: 'Array Dasar',
  summary:
    'Operasi fundamental untuk mengelola daftar data berurutan: menambah dan menghapus elemen di akhir/awal array, menyalin tanpa mutasi menggunakan slice dan spread, serta mengubah isi di tengah dengan splice.',
  keyPoints: [
    'push() dan pop() bekerja di akhir array; unshift() dan shift() bekerja di awal array.',
    'slice() bersifat immutable (mengembalikan salinan baru), sedangkan splice() mengubah array asli (mutasi).',
    'Di React dan state management modern, prioritaskan spread ([...arr, item]) atau toSorted() agar state tidak termutasi.',
  ],
  examples: [
    {
      id: 'push-pop-shift-unshift',
      title: 'Tambah & Hapus Elemen: push, pop, unshift, shift',
      explanation:
        'Method mutasi dasar untuk memperlakukan array seperti tumpukan (stack) atau antrean (queue). push/pop lebih cepat karena tidak menggeser indeks elemen lain.',
      tsCode: `const antrean: string[] = ['Budi', 'Sari'];

// Tambah di akhir & awal
antrean.push('Andi');
antrean.unshift('VIP-Rina');
console.log('Setelah ditambah:', antrean);

// Hapus dari akhir & awal
const keluarBelakang: string | undefined = antrean.pop();
const keluarDepan: string | undefined = antrean.shift();

console.log('Keluar belakang:', keluarBelakang);
console.log('Keluar depan:', keluarDepan);
console.log('Sisa antrean:', antrean);`,
      jsCode: `const antrean = ['Budi', 'Sari'];

// Tambah di akhir & awal
antrean.push('Andi');
antrean.unshift('VIP-Rina');
console.log('Setelah ditambah:', antrean);

// Hapus dari akhir & awal
const keluarBelakang = antrean.pop();
const keluarDepan = antrean.shift();

console.log('Keluar belakang:', keluarBelakang);
console.log('Keluar depan:', keluarDepan);
console.log('Sisa antrean:', antrean);`,
      defaultOutput: [
        'Setelah ditambah: ["VIP-Rina", "Budi", "Sari", "Andi"]',
        'Keluar belakang: Andi',
        'Keluar depan: VIP-Rina',
        'Sisa antrean: ["Budi", "Sari"]',
      ],
    },
    {
      id: 'slice-vs-splice',
      title: 'Perbedaan Penting: slice() vs splice()',
      explanation:
        'slice(mulai, akhir) menyalin sebagian array tanpa mengubah array asal. Sebaliknya, splice(mulai, jumlahHapus, ...sisipkan) memodifikasi array asal secara langsung.',
      tip: 'Ingat: S-L-I-C-E = Salin (aman); S-P-L-I-C-E = Potong/ubah di tempat.',
      tsCode: `const hari: string[] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

// slice: mengambil indeks 1 sampai sebelum 4 (array asli utuh)
const hariKerjaTengah: string[] = hari.slice(1, 4);
console.log('Hasil slice(1, 4):', hariKerjaTengah);
console.log('Array asli tetap:', hari);

// splice: hapus 1 elemen di indeks 2 ('Rabu') lalu sisipkan 'Libur Nasional'
const terhapus: string[] = hari.splice(2, 1, 'Libur Nasional');
console.log('Elemen terhapus:', terhapus);
console.log('Array setelah splice:', hari);`,
      jsCode: `const hari = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

// slice: mengambil indeks 1 sampai sebelum 4 (array asli utuh)
const hariKerjaTengah = hari.slice(1, 4);
console.log('Hasil slice(1, 4):', hariKerjaTengah);
console.log('Array asli tetap:', hari);

// splice: hapus 1 elemen di indeks 2 ('Rabu') lalu sisipkan 'Libur Nasional'
const terhapus = hari.splice(2, 1, 'Libur Nasional');
console.log('Elemen terhapus:', terhapus);
console.log('Array setelah splice:', hari);`,
      defaultOutput: [
        'Hasil slice(1, 4): ["Selasa", "Rabu", "Kamis"]',
        'Array asli tetap: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"]',
        'Elemen terhapus: ["Rabu"]',
        'Array setelah splice: ["Senin", "Selasa", "Libur Nasional", "Kamis", "Jumat"]',
      ],
    },
    {
      id: 'pencarian-indeks-dan-join',
      title: 'Cek Keberadaan: includes, indexOf, at & join',
      explanation:
        'Gunakan includes() untuk mengecek apakah nilai ada di array, at(-1) untuk mengambil elemen terakhir dengan rapi, serta join() untuk menggabungkan array menjadi string.',
      tsCode: `const izin: string[] = ['read', 'write', 'export'];

console.log('Boleh write:', izin.includes('write'));
console.log('Indeks export:', izin.indexOf('export'));
console.log('Elemen terakhir at(-1):', izin.at(-1));
console.log('Gabung koma:', izin.join(' | '));`,
      jsCode: `const izin = ['read', 'write', 'export'];

console.log('Boleh write:', izin.includes('write'));
console.log('Indeks export:', izin.indexOf('export'));
console.log('Elemen terakhir at(-1):', izin.at(-1));
console.log('Gabung koma:', izin.join(' | '));`,
      defaultOutput: [
        'Boleh write: true',
        'Indeks export: 2',
        'Elemen terakhir at(-1): export',
        'Gabung koma: read | write | export',
      ],
    },
    {
      id: 'gabung-dan-salin-immutable',
      title: 'Menggabungkan & Menyalin Array Secara Immutable',
      explanation:
        'Gunakan spread operator [...a, ...b] atau concat() untuk menggabungkan dan menyalin array tanpa memengaruhi referensi data sebelumnya.',
      tsCode: `const frontend: string[] = ['React', 'Vite'];
const backend: string[] = ['Express', 'PostgreSQL'];

// Salin & gabung tanpa mengubah frontend/backend
const fullstack: string[] = [...frontend, ...backend, 'Docker'];

// Menghapus item secara immutable dengan slice/spread atau filter
const tanpaVite: string[] = frontend.filter((tech) => tech !== 'Vite');

console.log('Fullstack:', fullstack);
console.log('Frontend asli:', frontend);
console.log('Tanpa Vite:', tanpaVite);`,
      jsCode: `const frontend = ['React', 'Vite'];
const backend = ['Express', 'PostgreSQL'];

// Salin & gabung tanpa mengubah frontend/backend
const fullstack = [...frontend, ...backend, 'Docker'];

// Menghapus item secara immutable
const tanpaVite = frontend.filter((tech) => tech !== 'Vite');

console.log('Fullstack:', fullstack);
console.log('Frontend asli:', frontend);
console.log('Tanpa Vite:', tanpaVite);`,
      defaultOutput: [
        'Fullstack: ["React", "Vite", "Express", "PostgreSQL", "Docker"]',
        'Frontend asli: ["React", "Vite"]',
        'Tanpa Vite: ["React"]',
      ],
    },
  ],
};
