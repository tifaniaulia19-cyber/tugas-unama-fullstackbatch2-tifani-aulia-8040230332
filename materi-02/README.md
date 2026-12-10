# Materi 02 · HTML semantik dan form

**Proyek — Pendaftaran workshop kampus.** Buat halaman informasi dan formulir pendaftaran.

- Gunakan `header`, `nav`, `main`, `section`, dan `footer`. Isi tabel jadwal dengan minimal tiga sesi serta gunakan `caption` dan header kolom.
- Pasang satu audio dan satu video pendek dengan kontrol pemutar, memakai media buatan sendiri atau aset berizin.
- Buat form nama, email, pilihan kelas, pilihan tipe peserta dengan radio, dan checkbox persetujuan. Hubungkan label dengan input dan gunakan validasi bawaan HTML pada isian wajib.
- Gunakan halaman HTML sederhana sebagai tujuan submit dengan metode GET dan data dummy.

**Uji.** Email yang salah atau persetujuan kosong menahan submit. Isian valid membuka halaman tujuan. Audio dan video dapat diputar.

## File yang dibuat

index.html, terima-kasih.html, assets/

## Panduan pengerjaan

1. Isi tabel dengan tiga sesi dan letakkan audio serta video dalam bagian media.
2. Buat form dengan label, atribut name, dan isian wajib.
3. Hubungkan action form ke terima-kasih.html dengan GET dan gunakan data dummy.

## Cara menjalankan

Buka `index.html` di browser.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Masukkan `andi@` lalu submit | browser menahan submit. | Submit tertahan; `email.validity.typeMismatch` bernilai `true` dan form tidak valid. |
| 2 | Isi semua field kecuali persetujuan | submit tertahan. | Submit tertahan; `setuju.validity.valueMissing` bernilai `true` dan form tidak valid. |
| 3 | Isi data valid lalu submit | halaman terima kasih terbuka. | `terima-kasih.html` terbuka dengan query GET dan ringkasan nama, email, kelas, serta tipe peserta. |
| 4 | Putar dan jeda kedua media | kontrol berfungsi. | Audio 8 detik dan video 6,21 detik termuat (`readyState` 4) serta dapat diputar dan dijeda. |
| 5 | Periksa tabel | tiga sesi muncul di bawah header yang benar. | Tiga baris sesi tampil dengan `caption` dan empat header kolom: Waktu, Sesi, Materi, Pemateri. |

Tema halaman memakai gradasi pink dengan teks putih pada kartu gelap dan teks hitam pada latar terang.

## Bukti pengumpulan

Bukti tampilan tersimpan di [`bukti/tampilan.png`](bukti/tampilan.png). Hasil uji aktual juga dicatat di README utama.
