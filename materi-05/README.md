# Materi 05 · Tailwind CSS dasar

**Proyek — Katalog kelas.** Buat hero dan enam kartu kelas, masing-masing berisi judul, deskripsi, durasi, dan tautan ke informasi pendaftaran.

- Gunakan Tailwind CSS v4 dengan proses build seperti contoh `materi-5`. Tautkan CSS hasil build ke HTML.
- Terapkan utility spacing, sizing, typography, background, border, radius, dan shadow. Susun metadata kartu dengan Flexbox dan daftar kelas dengan Grid.
- Buat layout mobile-first dengan satu kolom sebagai default, dua pada `sm`, dan tiga pada `lg`.

**Uji.** Enam kartu muncul pada ketiga lebar layar. Perubahan utility pada HTML tercermin setelah CSS dibangun ulang.

## File yang dibuat

package.json, package-lock.json, src/index.html, src/input.css, assets jika dipakai

## Panduan pengerjaan

1. Gunakan setup Tailwind v4 dari materi-5 dan hubungkan output.css ke HTML.
2. Buat hero serta enam kartu dengan utility spacing, typography, warna dan sizing.
3. Susun metadata kartu dengan Flexbox dan katalog dengan Grid responsif.

## Cara menjalankan

Dari folder tugas, jalankan `npm ci` lalu `npm start`. Biarkan watcher aktif dan buka `src/index.html` setelah `src/output.css` terbentuk.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | 375 px | 1 kolom. | Lolos: grid `1fr` (343 px) menampilkan 6 kartu vertikal, tanpa scroll horizontal. |
| 2 | 768 px | 2 kolom. | Lolos: `sm:grid-cols-2` menghasilkan 2 kolom (348 px per kartu), 6 kartu tampil. |
| 3 | 1280 px | 3 kolom. | Lolos: `lg:grid-cols-3` menghasilkan 3 kolom (346,7 px per kartu), 6 kartu tersusun 2 baris. |
| 4 | Ubah utility latar lalu simpan | gaya berubah setelah build mendeteksi perubahan. | Lolos: `bg-blush-50` diganti `bg-lime-50`; watcher `npm start` membangun ulang dalam ±221 ms dan computed `background-color` body berubah menjadi `oklch(0.986 0.031 120.757)` (lime-50). |
| 5 | Klik tautan pendaftaran | bagian tujuan tampil. | Lolos: klik "Info pendaftaran" mengarah ke `#pendaftaran`; section terlihat, `:target` aktif, dan ring highlight tampil (top 208 px pada viewport 900 px). |

## Bukti pengumpulan

Bukti utama ada di [`bukti/tampilan.png`](bukti/tampilan.png) (1280 px). Tangkapan tambahan: [`bukti/tampilan-375.png`](bukti/tampilan-375.png), [`bukti/tampilan-768.png`](bukti/tampilan-768.png), dan [`bukti/pendaftaran.png`](bukti/pendaftaran.png) untuk kondisi setelah tautan pendaftaran diklik. Hasil uji aktual juga dicatat pada tabel di atas dan README utama.
