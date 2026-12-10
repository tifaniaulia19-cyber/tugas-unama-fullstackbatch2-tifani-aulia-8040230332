# Materi 08 · Function, scope, hoisting, closure, dan this

**Proyek — Penghitung tiket workshop.** Buat program konsol yang mengelola kuota dua sesi secara independen.

- Gunakan function declaration untuk membuat sesi. Simpan kuota di scope fungsi dan kembalikan method `pesan(jumlah)` serta `lihatSisa()` yang mengakses kuota melalui closure. Tolak jumlah yang bukan bilangan bulat positif atau melebihi sisa kuota.
- Gunakan function expression untuk memvalidasi jumlah dan arrow function untuk memformat ringkasan.
- Simpan nama sesi pada object. Buat method biasa yang menggunakan `this` untuk membaca nama sesi.
- Buat demo hoisting terpisah yang menunjukkan hasil memanggil function declaration sebelum deklarasi, lalu membandingkannya dengan function expression yang disimpan dalam `const`. Tangani error agar demo bisa selesai.

**Uji.** Sesi A berkuota 5 dan sesi B berkuota 3. Setelah memesan 2 tiket A, sisanya 3 untuk A dan 3 untuk B. Pemesanan 4 tiket A ditolak dan sisa tetap 3.

## File yang dibuat

tiket.js

## Panduan pengerjaan

1. Buat fungsi pembentuk sesi dan letakkan kuota dalam scope lokal.
2. Validasi jumlah sebelum mengurangi kuota; panggil sesi sebagai object agar this merujuk sesi yang benar.
3. Letakkan demo hoisting dalam blok terpisah dan tangani ReferenceError.

## Cara menjalankan

Jalankan `node tiket.js`.

Lihat [contoh output](contoh-output.txt) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Buat A=5 dan B=3, pesan 2 tiket A | A=3, B=3. | Lolos: tercetak `Sesi A — 2 tiket dipesan. Sisa 3.` dan `Sesi B — Sisa 3.`; kuota kedua sesi independen karena masing-masing tersimpan di closure. |
| 2 | Pesan 4 tiket A | ditolak, A tetap 3. | Lolos: tercetak `Sesi A — Pemesanan 4 tiket ditolak. Sisa 3.`; validasi `jumlah > sisa` menolak sebelum kuota dikurangi. |
| 3 | Pesan 0 atau 1.5 | ditolak. | Lolos: `node tiket.js validasi` menolak `0`, `1.5`, `-1`, dan string `"2"` dengan alasan masing-masing; sisa tetap 5. |
| 4 | Panggil declaration sebelum definisi | berhasil; function expression const → ReferenceError tertangani. | Lolos: `panggilDeclaration()` dipanggil sebelum deklarasinya dan berhasil; `panggilExpression()` yang disimpan di `const` menghasilkan `ReferenceError` yang ditangkap `try/catch` sehingga demo selesai. |

## Bukti pengumpulan

Bukti keluaran aktual ada di [`bukti/output.txt`](bukti/output.txt), berisi hasil `node tiket.js` dan `node tiket.js validasi`.
