# Materi 09 · Prototype dan OOP

**Proyek — Peminjaman buku.** Buat program konsol dengan kelas dasar `Buku` dan dua turunannya, `BukuFisik` dan `BukuDigital`.

- Isi kode dan judul lewat constructor. Gunakan private field untuk status pinjam dan private method untuk validasi perubahan status. Sediakan method publik untuk meminjam dan mengembalikan buku.
- Tetapkan batas pinjam tujuh hari untuk buku fisik dan tiga hari untuk buku digital melalui method yang dioverride. Tampilkan ringkasan kedua jenis melalui pemanggilan method yang sama dari satu array.
- Buat static method untuk memvalidasi kode buku berformat `BK-001`. Tunjukkan di konsol bahwa dua instance dari kelas yang sama berbagi referensi method publik melalui prototype.
- Tolak peminjaman ganda dan pengembalian buku yang belum dipinjam. Tampilkan pesan status yang sesuai.

**Uji.** Peminjaman pertama sukses, peminjaman kedua atas buku yang sama ditolak, dan setelah pengembalian buku dapat dipinjam lagi. Kedua jenis buku menampilkan durasi yang sesuai.

## File yang dibuat

perpustakaan.js

## Panduan pengerjaan

1. Buat kelas dasar dengan constructor dan status privat.
2. Tambahkan jenis fisik serta digital, lalu override durasi pinjam.
3. Validasi kode lewat static method dan demonstrasikan referensi prototype.
4. Jalankan urutan pinjam, pinjam ulang, dan kembali.

## Cara menjalankan

Jalankan `node perpustakaan.js`.

Lihat [contoh output](contoh-output.txt) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Kode BK-001 | valid; ABC → ditolak. | Lolos: `Buku.validasiKode('BK-001')` bernilai `true` dan `ABC` bernilai `false`; `new BukuFisik('ABC', ...)` melempar `Kode buku tidak valid: ABC`. |
| 2 | Kembalikan buku yang tersedia | ditolak. | Lolos: `kembalikan()` pada buku yang belum dipinjam mencetak `BK-004 belum dipinjam.` dan tidak mengubah status. |
| 3 | Pinjam buku dua kali | pertama sukses, kedua ditolak. | Lolos: peminjaman pertama mencetak `BK-004 berhasil dipinjam.`, peminjaman kedua mencetak `BK-004 sudah dipinjam.` |
| 4 | Kembalikan lalu pinjam lagi | sukses. | Lolos: setelah `BK-004 berhasil dikembalikan.`, peminjaman berikutnya mencetak `BK-004 berhasil dipinjam.` |
| 5 | Bandingkan method dua instance dari kelas sama | true. | Lolos: `bukuFisik.pinjam === bukuFisikLain.pinjam` bernilai `true`; method publik dibagi lewat prototype. Kedua jenis juga menampilkan durasi 7 hari dan 3 hari. |

## Bukti pengumpulan

Bukti keluaran aktual ada di [`bukti/output.txt`](bukti/output.txt), berisi hasil `node perpustakaan.js` dan `node perpustakaan.js validasi`.

