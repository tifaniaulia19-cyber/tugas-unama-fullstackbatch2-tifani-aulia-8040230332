# Materi 06 · Tailwind CSS lanjutan

**Proyek — Form pendaftaran bertema terang dan gelap.** Buat form nama, email, pilihan kelas, serta checkbox persetujuan.

- Gunakan `@tailwindcss/forms`. Definisikan minimal dua token warna di `@theme` dan gunakan token tersebut pada komponen.
- Gunakan varian `hover:`, `focus-visible:` pada elemen yang relevan, `invalid:` pada input email, serta `disabled:` pada satu pilihan yang kuotanya penuh. Sediakan pesan bantuan di dekat input email.
- Gunakan `@custom-variant dark` berbasis class dan `dark:` pada latar, teks, dan bidang form. Pengujian boleh dilakukan dengan menambah atau menghapus class `dark` pada elemen `html`. Tombol pengalih tema bersifat opsional.

**Uji.** Kedua tema terbaca, fokus terlihat saat menekan Tab, opsi penuh tidak bisa dipilih, dan email yang salah mendapat gaya invalid.

## File yang dibuat

package.json, package-lock.json, src/index.html, src/input.css

## Panduan pengerjaan

1. Salin pola setup Tailwind dari materi-6, termasuk plugin forms.
2. Buat token warna, susun field, dan terapkan state variants.
3. Definisikan varian dark berbasis class dan uji dengan menambah serta menghapus class dark pada html.

## Cara menjalankan

Dari folder tugas, jalankan `npm ci` lalu `npm start`. Biarkan watcher aktif dan buka `src/index.html` setelah `src/output.css` terbentuk.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Tanpa class dark | mode terang. | Lolos: body `rgb(255, 247, 251)`, teks `rgb(31, 24, 33)`, kartu putih, input berlatar putih, dan border `rgb(243, 215, 230)`. |
| 2 | Dengan class dark | mode gelap pada label, latar, dan input. | Lolos: body menjadi slate-950 (`oklch(0.129 0.042 264.695)`), teks slate-100, kartu dan input berlatar gelap; tidak ada scroll horizontal. |
| 3 | Tekan Tab | ring fokus terlihat. | Lolos: fokus keyboard sampai ke input nama, `:focus-visible` aktif, border menjadi brand, dan ring 4 px `brand-ring/50` tampil. |
| 4 | Isi andi@ | input email memakai gaya invalid. | Lolos: `validity.typeMismatch` bernilai `true`, border dan teks menjadi `rgb(225, 29, 72)`, pesan bantuan tersembunyi, dan pesan error tampil. |
| 5 | Pilih kelas penuh | pilihan tidak bisa diaktifkan. | Lolos: radio React `disabled`, klik paksa tidak membuatnya tercentang, kursor `not-allowed`, dan kartu beropacity 0,6. |

## Bukti pengumpulan

Bukti utama ada di [`bukti/tampilan.png`](bukti/tampilan.png) (mode terang, 1280 px). Bukti tambahan: [`bukti/tampilan-gelap.png`](bukti/tampilan-gelap.png), [`bukti/tampilan-fokus.png`](bukti/tampilan-fokus.png), [`bukti/tampilan-invalid.png`](bukti/tampilan-invalid.png), dan [`bukti/tampilan-375.png`](bukti/tampilan-375.png). Hasil uji aktual juga dicatat pada tabel di atas dan README utama.
