import { useCallback, useMemo, useRef, useState } from 'react';
import TaskRow from './components/TaskRow.jsx';

// Contoh yang ditambahkan lewat satu klik "Tambah 3 contoh".
const CONTOH = [
  { judul: 'Latihan DOM', kategori: 'DOM' },
  { judul: 'Latihan useState', kategori: 'Hooks' },
  { judul: 'Latihan useMemo', kategori: 'Hooks' },
];

export default function App() {
  const [tugas, setTugas] = useState([]);
  const [judulBaru, setJudulBaru] = useState('');
  const [kataKunci, setKataKunci] = useState('');
  const [error, setError] = useState('');

  // useRef: fokus kembali ke input judul setelah tugas ditambahkan.
  const inputRef = useRef(null);

  // useRef: penghitung ID agar setiap tugas mendapat ID berbeda.
  const idRef = useRef(1);

  const buatId = () => `tugas-${idRef.current++}`;

  const tambahTugas = (event) => {
    event.preventDefault();

    const judul = judulBaru.trim();

    if (judul === '') {
      setError('Judul tugas tidak boleh kosong.');
      inputRef.current?.focus();
      return;
    }

    setError('');

    // ID dibuat lebih dulu, lalu updater fungsional menambahkan ke daftar terbaru.
    const id = buatId();
    setTugas((daftar) => [
      ...daftar,
      { id, judul, kategori: 'Umum', selesai: false },
    ]);

    setJudulBaru('');
    inputRef.current?.focus();
  };

  const tambahTigaContoh = () => {
    // Tiga updater fungsional dalam satu event. Setiap ID dibuat sebelum
    // updater dipanggil sehingga ketiganya berbeda dan tugas lama tetap ada.
    CONTOH.forEach((contoh) => {
      const id = buatId();
      setTugas((daftar) => [
        ...daftar,
        { id, judul: contoh.judul, kategori: contoh.kategori, selesai: false },
      ]);
    });

    setError('');
    inputRef.current?.focus();
  };

  // useCallback: referensi handler stabil untuk baris yang dibungkus memo.
  // Updater fungsional selalu membaca daftar tugas terbaru.
  const ubahStatus = useCallback((id) => {
    setTugas((daftar) =>
      daftar.map((item) =>
        item.id === id ? { ...item, selesai: !item.selesai } : item
      )
    );
  }, []);

  // useMemo: hasil filter dihitung ulang hanya saat daftar atau kata kunci berubah.
  const hasilFilter = useMemo(() => {
    const kunci = kataKunci.trim().toLowerCase();

    if (kunci === '') {
      return tugas;
    }

    return tugas.filter((item) => item.judul.toLowerCase().includes(kunci));
  }, [tugas, kataKunci]);

  const jumlahSelesai = tugas.filter((item) => item.selesai).length;
  const adaKataKunci = kataKunci.trim() !== '';

  // Conditional rendering: daftar kosong, hasil filter kosong, atau daftar berisi.
  let konten;

  if (tugas.length === 0) {
    konten = (
      <div className="kosong" data-testid="state-kosong">
        <span className="kosong-ikon" aria-hidden="true">
          ✎
        </span>
        <p className="kosong-judul">Belum ada tugas.</p>
        <p className="kosong-teks">
          Tambahkan tugas belajar pertama lewat form di atas.
        </p>
      </div>
    );
  } else if (hasilFilter.length === 0) {
    konten = (
      <div className="kosong kosong--cari" data-testid="state-tidak-cocok">
        <span className="kosong-ikon" aria-hidden="true">
          ⌕
        </span>
        <p className="kosong-judul">Tidak ada tugas yang cocok.</p>
        <p className="kosong-teks">
          Tidak ada hasil untuk <strong>{kataKunci.trim()}</strong>. Coba kata
          kunci lain.
        </p>
      </div>
    );
  } else {
    konten = (
      <ul className="daftar" data-testid="daftar-tugas">
        {hasilFilter.map((item) => (
          <TaskRow key={item.id} tugas={item} onToggle={ubahStatus} />
        ))}
      </ul>
    );
  }

  return (
    <main className="halaman">
      <header className="header">
        <p className="eyebrow">Materi 13 · React Hooks</p>
        <h1>Pengelola Tugas</h1>
        <p className="deskripsi">
          Catat target belajar, cari dengan cepat, dan tandai tugas yang sudah
          selesai. Hanya baris yang berubah yang dirender ulang.
        </p>
      </header>

      <section className="panel" aria-labelledby="judul-tambah">
        <div className="panel-head">
          <h2 id="judul-tambah">Tambah tugas</h2>
          <span className="label-jumlah" data-testid="label-jumlah">
            {tugas.length} tugas · {jumlahSelesai} selesai
          </span>
        </div>

        <form className="form-tambah" onSubmit={tambahTugas} noValidate>
          <label className="sr-only" htmlFor="judul-baru">
            Judul tugas
          </label>
          <input
            ref={inputRef}
            id="judul-baru"
            name="judul"
            type="text"
            placeholder="Contoh: Belajar React hooks"
            autoComplete="off"
            value={judulBaru}
            onChange={(event) => {
              setJudulBaru(event.target.value);
              if (error) setError('');
            }}
          />
          <button type="submit" className="tombol tombol--primary">
            Tambah
          </button>
          <button
            type="button"
            className="tombol tombol--soft"
            onClick={tambahTigaContoh}
            data-testid="tambah-contoh"
          >
            Tambah 3 contoh
          </button>
        </form>

        <p className="error" role="alert" hidden={error === ''}>
          {error}
        </p>

        <div className="alat">
          <div className="cari">
            <span className="cari-ikon" aria-hidden="true">
              ⌕
            </span>
            <label className="sr-only" htmlFor="cari-tugas">
              Cari tugas
            </label>
            <input
              id="cari-tugas"
              type="search"
              placeholder="Cari tugas..."
              autoComplete="off"
              value={kataKunci}
              onChange={(event) => setKataKunci(event.target.value)}
            />
          </div>

          <p className="ringkasan" aria-live="polite" data-testid="ringkasan">
            {adaKataKunci
              ? `Filter menampilkan ${hasilFilter.length} hasil.`
              : `${tugas.length} tugas · ${jumlahSelesai} selesai`}
          </p>
        </div>

        <div className="konten" data-testid="konten">
          {konten}
        </div>
      </section>

      <p className="catatan">
        Tips: tekan <strong>Tambah 3 contoh</strong> untuk melihat tiga updater
        fungsional berjalan dalam satu event.
      </p>
    </main>
  );
}
