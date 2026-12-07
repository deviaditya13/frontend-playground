import { CheatsheetModule } from '../types/cheatsheet';

export const asynchronousModule: CheatsheetModule = {
  id: 'asynchronous',
  number: '09',
  title: 'Asynchronous (Promise, async/await, fetch, try-catch)',
  shortTitle: 'Asynchronous',
  summary:
    'Menangani operasi non-blocking seperti permintaan jaringan API, timer, dan pembacaan data secara bersih menggunakan Promise, sintaks async/await, blok try-catch-finally, serta eksekusi paralel dengan Promise.all.',
  keyPoints: [
    'async/await membuat kode asynchronous terbaca seperti kode sinkron tanpa callback bersarang.',
    'Selalu periksa response.ok saat memakai fetch() karena status HTTP 404/500 tidak otomatis melempar error.',
    'Gunakan Promise.all() saat beberapa request tidak saling bergantung agar waktu tunggu jauh lebih cepat.',
  ],
  examples: [
    {
      id: 'promise-dasar',
      title: 'Membuat & Mengonsumsi Promise',
      explanation:
        'Promise merepresentasikan nilai yang akan tersedia di masa depan dengan tiga status: pending, fulfilled (resolve), atau rejected (reject).',
      tsCode: `function cekKoneksi(serverAktif: boolean): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (serverAktif) {
        resolve('Koneksi server stabil (200 OK)');
      } else {
        reject(new Error('Server tidak merespons (503)'));
      }
    }, 50);
  });
}

cekKoneksi(true)
  .then((pesan) => console.log('Sukses:', pesan))
  .catch((err: Error) => console.error('Gagal:', err.message))
  .finally(() => console.log('Pengecekan selesai.'));`,
      jsCode: `function cekKoneksi(serverAktif) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (serverAktif) {
        resolve('Koneksi server stabil (200 OK)');
      } else {
        reject(new Error('Server tidak merespons (503)'));
      }
    }, 50);
  });
}

cekKoneksi(true)
  .then((pesan) => console.log('Sukses:', pesan))
  .catch((err) => console.error('Gagal:', err.message))
  .finally(() => console.log('Pengecekan selesai.'));`,
      defaultOutput: [
        'Sukses: Koneksi server stabil (200 OK)',
        'Pengecekan selesai.',
      ],
    },
    {
      id: 'async-await-try-catch',
      title: 'async / await dengan Penanganan Error try-catch',
      explanation:
        'Kata kunci await menjeda eksekusi fungsi async sampai Promise selesai, sementara blok try-catch menangkap kegagalan Promise secara terstruktur.',
      tsCode: `interface DataPesanan {
  id: string;
  total: number;
}

function ambilPesanan(id: string): Promise<DataPesanan> {
  return new Promise((resolve, reject) => {
    if (!id) return reject(new Error('ID pesanan wajib diisi'));
    setTimeout(() => resolve({ id, total: 275000 }), 30);
  });
}

async function muatDetail(id: string): Promise<void> {
  try {
    const data = await ambilPesanan(id);
    console.log('Detail pesanan:', data);
  } catch (error) {
    const pesan = error instanceof Error ? error.message : 'Error tidak diketahui';
    console.log('Tertangkap di catch:', pesan);
  } finally {
    console.log('Proses pemuatan selesai');
  }
}

await muatDetail('ORD-99');`,
      jsCode: `function ambilPesanan(id) {
  return new Promise((resolve, reject) => {
    if (!id) return reject(new Error('ID pesanan wajib diisi'));
    setTimeout(() => resolve({ id, total: 275000 }), 30);
  });
}

async function muatDetail(id) {
  try {
    const data = await ambilPesanan(id);
    console.log('Detail pesanan:', data);
  } catch (error) {
    const pesan = error instanceof Error ? error.message : 'Error tidak diketahui';
    console.log('Tertangkap di catch:', pesan);
  } finally {
    console.log('Proses pemuatan selesai');
  }
}

await muatDetail('ORD-99');`,
      defaultOutput: [
        'Detail pesanan: {"id":"ORD-99","total":275000}',
        'Proses pemuatan selesai',
      ],
    },
    {
      id: 'fetch-api-aman',
      title: 'Pola Aman Mengambil Data JSON dengan fetch()',
      explanation:
        'fetch() mengembalikan Response. Pastikan mengecek response.ok sebelum memanggil response.json() dan membungkusnya dalam try-catch.',
      tip: 'Contoh di bawah memakai Data URL JSON agar dapat langsung dijalankan offline di browser dengan API fetch() asli.',
      tsCode: `interface ProfilApi {
  id: number;
  nama: string;
  peran: string;
}

const contohPayload = JSON.stringify({
  id: 7,
  nama: 'Raka Mahendra',
  peran: 'Backend Engineer',
});

async function ambilProfil(url: string): Promise<void> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`HTTP Error! Status: \${response.status}\`);
    }
    const data: ProfilApi = await response.json();
    console.log('Data dari fetch:', data);
  } catch (err) {
    console.error('Gagal fetch:', err);
  }
}

await ambilProfil('data:application/json;charset=utf-8,' + encodeURIComponent(contohPayload));`,
      jsCode: `const contohPayload = JSON.stringify({
  id: 7,
  nama: 'Raka Mahendra',
  peran: 'Backend Engineer',
});

async function ambilProfil(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`HTTP Error! Status: \${response.status}\`);
    }
    const data = await response.json();
    console.log('Data dari fetch:', data);
  } catch (err) {
    console.error('Gagal fetch:', err);
  }
}

await ambilProfil('data:application/json;charset=utf-8,' + encodeURIComponent(contohPayload));`,
      defaultOutput: [
        'Data dari fetch: {"id":7,"nama":"Raka Mahendra","peran":"Backend Engineer"}',
      ],
    },
    {
      id: 'promise-all-paralel',
      title: 'Eksekusi Paralel dengan Promise.all() & Promise.allSettled()',
      explanation:
        'Jalankan beberapa tugas asinkron secara bersamaan dengan Promise.all() jika semuanya wajib sukses, atau Promise.allSettled() jika ingin tetap menerima hasil sebagian yang berhasil.',
      tsCode: `const ambilUser = (): Promise<string> =>
  new Promise((res) => setTimeout(() => res('User: Dina'), 30));

const ambilNotifikasi = (): Promise<number> =>
  new Promise((res) => setTimeout(() => res(5), 20));

const [user, jumlahNotif] = await Promise.all([
  ambilUser(),
  ambilNotifikasi(),
]);

console.log(user, '| Notifikasi belum dibaca:', jumlahNotif);

// allSettled tetap selesai meski ada yang reject
const hasilSemua = await Promise.allSettled([
  Promise.resolve('OK'),
  Promise.reject(new Error('Timeout')),
]);

console.log(
  'Status allSettled:',
  hasilSemua.map((r) => r.status)
);`,
      jsCode: `const ambilUser = () =>
  new Promise((res) => setTimeout(() => res('User: Dina'), 30));

const ambilNotifikasi = () =>
  new Promise((res) => setTimeout(() => res(5), 20));

const [user, jumlahNotif] = await Promise.all([
  ambilUser(),
  ambilNotifikasi(),
]);

console.log(user, '| Notifikasi belum dibaca:', jumlahNotif);

const hasilSemua = await Promise.allSettled([
  Promise.resolve('OK'),
  Promise.reject(new Error('Timeout')),
]);

console.log(
  'Status allSettled:',
  hasilSemua.map((r) => r.status)
);`,
      defaultOutput: [
        'User: Dina | Notifikasi belum dibaca: 5',
        'Status allSettled: ["fulfilled", "rejected"]',
      ],
    },
  ],
};
