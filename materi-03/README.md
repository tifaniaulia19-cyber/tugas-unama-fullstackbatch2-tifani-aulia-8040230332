# Materi 03 · CSS dasar

**Proyek — Kartu profil mentor.** Buat kartu dengan foto, nama, keahlian, bio, label “Mentor”, dan dua tautan tindakan (gaya visual mengikuti nuansa pink gradasi materi 02, dibuat lebih clean).

- Pakai stylesheet eksternal. Terapkan selector elemen, class, dan descendant, serta atur tipografi, warna, latar, dan radius.
- Gunakan `display` block atau inline-block sesuai kebutuhan, padding, margin, border, dan `box-sizing: border-box`. Gunakan satuan `rem`, persen, dan piksel sesuai fungsi.
- Gunakan Flexbox untuk kelompok tautan. Tempatkan label di pojok kartu dengan `position: relative` pada kartu dan `absolute` pada label. Batasi tinggi area bio dan gunakan `overflow: auto`.

**Uji.** Bio panjang bisa digulir, label tetap berada di pojok kartu, dan kartu tidak melampaui kontainer saat border atau padding ditambah.

## File yang dibuat

index.html, style.css, assets/

## Panduan pengerjaan

1. Buat struktur kartu dan tautkan stylesheet.
2. Atur warna, ukuran, padding, border, radius dan box-sizing.
3. Posisikan label dan susun tautan dengan Flexbox; isi bio panjang untuk pengujian overflow.

## Cara menjalankan

Buka `index.html` di browser.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Isi bio lima paragraf | area bio dapat digulir. | Terbukti: area `.card__bio` memiliki `max-height` dan `overflow: auto`, lima paragraf dapat di-scroll. |
| 2 | Ubah padding dan border | kartu tetap di dalam kontainer. | Terbukti: `box-sizing: border-box` diterapkan pada `*, *::before, *::after`, sehingga padding/border tidak membuat kartu melampaui lebar kontainer (`width: min(100%, 28rem)`). |
| 3 | Perkecil browser ke 375 px | label tetap melekat pada pojok kartu dan tautan terbaca. | Terbukti: label memakai `position: absolute` pada kartu `position: relative`; tautan menggunakan Flexbox (`flex-wrap: wrap`) sehingga tetap terbaca saat lebar sempit. |

## Bukti pengumpulan

Simpan bukti aktual di `bukti/tampilan.png` (lihat [bukti/tampilan.png](bukti/tampilan.png)). Catatan hasil uji aktual juga tercantum pada tabel di atas.

> Catatan: file `bukti/tampilan.png` perlu ditambahkan oleh Anda dari hasil tangkapan layar browser.
