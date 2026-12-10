# Materi 12 · React dasar dan lifecycle

**Proyek — Panel sesi belajar.** Buat aplikasi React dengan Vite dan JSX. Tampilkan profil mentor serta penghitung waktu sesi.

- Buat satu class component sederhana untuk salam dan gunakan function component untuk `MentorCard`, `CustomButton`, dan `SessionTimer`. Kirim data mentor melalui props dan tampilkan minimal dua kartu dengan data berbeda.
- Gunakan `className` dan prop `style` untuk variasi kartu. Teruskan atribut seperti `disabled` dari `CustomButton` dengan rest props.
- Gunakan `useState` untuk detik dan status timer. Buat tombol mulai, jeda, reset, serta tampilkan/sembunyikan timer. Gunakan `useEffect` untuk menjalankan interval saat aktif dan membersihkannya saat dijeda atau komponen dilepas.

**Uji.** Timer bertambah satu per detik. Menekan mulai berulang tidak mempercepat timer. Jeda menahan angka, reset mengembalikan ke nol dalam keadaan berhenti, dan timer yang ditampilkan kembali dimulai dari nol.

## File yang dibuat

package.json, package-lock.json, index.html, src/App.jsx, src/components/

## Panduan pengerjaan

1. Buat project Vite React JSX dan pecah UI ke komponen.
2. Isi kartu berdasarkan props dan teruskan atribut tombol.
3. Kelola status timer dan detik; pasang interval di effect dengan cleanup.
4. Pisahkan tombol tampil/sembunyi di komponen induk.

## Cara menjalankan

Dari folder tugas, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang dicetak Vite.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Muat halaman | dua kartu dengan data berbeda dan 0 detik. | Lolos: kartu **Dinda · HTML/CSS** dan **Andi · JavaScript** tampil dengan data berbeda; salam class component "Halo, peserta!" tampil; timer `00:00` berstatus `Berhenti` dan tombol Mulai aktif. |
| 2 | Klik Mulai dua kali | laju tetap sekitar satu detik per detik. | Lolos: timer mencapai `00:03` dalam ±3.015 ms (≈1 detik per detik) meski Mulai diklik dua kali; tombol Mulai menjadi `disabled` dan Jeda aktif. |
| 3 | Klik Jeda lalu tunggu | angka tetap. | Lolos: timer berhenti di `00:03` dan tetap `00:03` setelah menunggu ±1,6 detik; status berubah menjadi `Berhenti`. |
| 4 | Klik Reset | 0 dan berhenti. | Lolos: timer kembali `00:00`, status `Berhenti`, tombol Jeda dan Reset kembali `disabled`. |
| 5 | Sembunyikan saat aktif, lalu tampilkan | 0 dan berhenti. | Lolos: timer disembunyikan saat berjalan (`00:02`), tombol berubah menjadi `Tampilkan`; saat ditampilkan lagi timer `00:00` berstatus `Berhenti` dan tetap nol setelah ditunggu. |

## Bukti pengumpulan

Bukti ada di [`bukti/tampilan.png`](bukti/tampilan.png) (timer `00:03` berhenti setelah dijeda) dan [`bukti/tampilan-375.png`](bukti/tampilan-375.png) (tampilan satu kolom pada 375 px tanpa scroll horizontal). Tidak ada error console selama pengujian.
