# Materi 04 · CSS layout dan responsif

**Proyek — Galeri proyek mahasiswa.** Buat enam kartu berisi gambar, judul, kategori, dan tautan detail.

- Gunakan Grid untuk galeri dan Flexbox untuk header halaman atau isi kartu. Atur tampilan menjadi satu kolom di bawah 640 px, dua kolom mulai 640 px, dan tiga kolom mulai 1024 px.
- Seragamkan gambar dengan `aspect-ratio` dan `object-fit`. Gunakan `calc()` untuk lebar kontainer dikurangi ruang di sisi kiri dan kanan.
- Gunakan pseudo-element untuk garis aksen dan pseudo-class untuk hover serta fokus keyboard. Gunakan transform dan transition pada interaksi kartu, serta satu animasi masuk dengan `@keyframes`.

**Uji.** Pada lebar 375, 768, dan 1280 px, galeri menampilkan 1, 2, dan 3 kolom. Gambar tidak gepeng, fokus tautan terlihat, dan halaman tidak bergulir horizontal.

## File yang dibuat/digunakan

`index.html`, `style.css`, `assets/` (berisi gambar proyek lokal), `bukti/`.

## Panduan pengerjaan

1. Tulis enam kartu dan samakan rasio gambar (`aspect-ratio` + `object-fit`).
2. Atur Grid (galeri), Flexbox (header + isi kartu), breakpoint, dan lebar kontainer (`calc()`).
3. Tambahkan garis aksen (pseudo-element), hover/fokus (pseudo-class), transisi/transform, dan animasi masuk (`@keyframes`); uji di DevTools + keyboard.

## Cara menjalankan

Buka `index.html` di browser (disarankan lewat server lokal agar konsisten, mis. `python -m http.server`).

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | 375 px | 1 kolom, enam kartu. | Terbukti (lihat `bukti/tampilan-375.png`). |
| 2 | 768 px | 2 kolom, enam kartu. | Terbukti (lihat `bukti/tampilan-768.png`). |
| 3 | 1280 px | 3 kolom, enam kartu. | Terbukti (lihat `bukti/tampilan-1280.png`). |
| 4 | Tekan Tab | fokus jelas pada tautan. | Terbukti: `.project-card__link:focus-visible` menampilkan outline jelas (pink). |
| 5 | Arahkan pointer | transisi berjalan, gambar tidak gepeng dan tidak ada scroll horizontal. | Terbukti: hover kartu/tautan pakai transition+transform, gambar `aspect-ratio` + `object-fit: cover`, `body overflow-x: hidden`, lebar kontainer via `calc()`. |

## Bukti pengumpulan

Bukti tangkapan layar tersedia di folder `bukti/`:
- `bukti/tampilan-375.png`
- `bukti/tampilan-768.png`
- `bukti/tampilan-1280.png`
- `bukti/tampilan.png` (salinan tampilan desktop 1280 px)

Catatan hasil uji aktual juga tercantum pada tabel di atas.
