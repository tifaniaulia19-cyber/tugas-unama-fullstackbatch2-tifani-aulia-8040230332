# Materi 01 · HTML dasar

**Proyek — Profil mahasiswa.** Buat `index.html` berisi nama, foto atau avatar, biodata, daftar keterampilan, serta tautan portofolio.

- Gunakan satu `h1`, minimal dua `h2`, paragraf, serta `strong` dan `em` sesuai makna.
- Gunakan `ul` untuk keterampilan dan `ol` untuk tiga target belajar berurutan.
- Sertakan gambar lokal dengan teks alternatif, tautan eksternal, tautan menuju bagian kontak, dan satu komentar HTML untuk menandai bagian kode.

**Uji.** Tautan kontak melompat ke bagian yang tepat, tautan portofolio dapat dibuka, dan teks alternatif tersedia saat gambar gagal dimuat.

## File yang dibuat

index.html, assets/foto.jpg

## Panduan pengerjaan

1. Buat struktur dokumen dan beri judul tab.
2. Isi bagian biodata, keterampilan, target, dan kontak.
3. Hubungkan tautan internal dengan ID kontak dan gunakan jalur relatif untuk foto.

## Cara menjalankan

Buka `index.html` di browser.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Buka halaman | tampil satu judul utama dan bagian profil. | Sesuai: tampil satu `h1` "Tifani Aulia", empat `h2`, avatar, biodata, keterampilan, target, dan kontak. |
| 2 | Klik Kontak | URL berakhiran #kontak dan browser menuju bagian kontak. | Sesuai: URL berakhiran `#kontak` dan halaman menggulir ke bagian kontak (`scrollY` 1450). |
| 3 | Klik portofolio | tujuan dapat dibuka. | Sesuai: tautan `https://github.com/` terbuka di tab baru dan merespons HTTP 200. |
| 4 | Ubah sementara jalur foto | teks alternatif tampil. | Sesuai: gambar gagal dimuat (`naturalWidth` 0) dan teks alternatif "Foto Tifani Aulia" tampil. |

## Bukti pengumpulan

Bukti tampilan tersimpan di [`bukti/tampilan.png`](bukti/tampilan.png). Catatan hasil uji aktual juga diringkas di README utama.
