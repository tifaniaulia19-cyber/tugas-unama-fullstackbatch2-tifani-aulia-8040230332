# Materi 13 · React hooks dan rendering

**Proyek — Panel pengelola tugas belajar.** Buat daftar tugas yang bisa ditambah, dicari, dan ditandai selesai.

- Gunakan conditional rendering untuk membedakan daftar kosong, hasil pencarian kosong, dan daftar berisi item. Gunakan `useRef` untuk mengembalikan fokus ke input judul setelah tugas ditambahkan.
- Gunakan `useMemo` untuk menghitung hasil filter. Gunakan `useCallback` untuk handler perubahan status yang diteruskan ke komponen baris yang dibungkus `memo`. Pastikan handler memakai data terbaru.
- Buat fitur “Tambah 3 contoh” yang memanggil updater state tiga kali dalam satu event. Gunakan bentuk updater fungsional agar ketiganya masuk dengan ID berbeda dan tugas lama tetap ada.

**Uji.** Satu klik “Tambah 3 contoh” menghasilkan tepat tiga tugas baru. Pencarian cocok tanpa membedakan huruf besar dan kecil. Menandai satu tugas selesai hanya mengubah status tugas tersebut, dan fokus kembali ke input setelah penambahan manual.

## File yang dibuat

package.json, package-lock.json, index.html, src/App.jsx, src/components/

## Panduan pengerjaan

1. Buat state daftar dan input pencarian.
2. Gunakan tiga tampilan bersyarat, lalu memo-kan hasil pencarian.
3. Hubungkan useRef ke input dan gunakan callback stabil untuk tombol status pada baris memo.
4. Panggil updater fungsional tiga kali dan buat ID berbeda sebelum meneruskannya ke updater.

## Cara menjalankan

Dari folder tugas, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang dicetak Vite.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Daftar baru | pesan belum ada tugas. | Lolos: tampil pesan `Belum ada tugas.` dengan ajakan menambah tugas pertama; label dan ringkasan `0 tugas · 0 selesai`; daftar tidak dirender. |
| 2 | Tambah satu tugas | input kembali fokus. | Lolos: setelah menambah `Belajar React`, baris muncul, input dikosongkan, dan `document.activeElement` kembali ke `#judul-baru`. Submit kosong juga ditolak dengan pesan `Judul tugas tidak boleh kosong.` |
| 3 | Klik Tambah 3 contoh | jumlah menjadi 4 dan tugas pertama tetap ada. | Lolos: satu klik menghasilkan tepat 3 tugas baru, total 4 baris; `Belajar React` tetap di urutan pertama; ID `tugas-1` sampai `tugas-4` semuanya unik. |
| 4 | Cari DOM dan dom | hasil sama. | Lolos: kedua pencarian menampilkan satu hasil `Latihan DOM` dengan ringkasan `Filter menampilkan 1 hasil.` |
| 5 | Cari teks yang tidak cocok | pesan hasil tidak ditemukan. | Lolos: pencarian `zzz-tidak-ada` menampilkan `Tidak ada tugas yang cocok.` dengan 0 baris, bukan pesan daftar kosong; ringkasan `Filter menampilkan 0 hasil.` |
| 6 | Tandai satu tugas | hanya status baris itu berubah. | Lolos: menandai `Latihan useState` hanya mengubah baris tersebut menjadi `baris selesai` dengan `aria-pressed="true"` dan tombol `Aktifkan`; baris lain tetap aktif. Setelah menambah tugas baru, menandainya juga hanya mengubah baris itu, membuktikan handler memakai data terbaru. |

## Bukti pengumpulan

Bukti utama ada di [`bukti/tampilan.png`](bukti/tampilan.png) — pencarian `dom` menampilkan satu hasil. Bukti tambahan: [`tampilan-kosong.png`](bukti/tampilan-kosong.png), [`tampilan-tidak-cocok.png`](bukti/tampilan-tidak-cocok.png), [`tampilan-selesai.png`](bukti/tampilan-selesai.png), dan [`tampilan-375.png`](bukti/tampilan-375.png). Tidak ada error console selama pengujian.
