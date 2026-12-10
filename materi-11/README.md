# Materi 11 · DOM dan event

**Proyek — Checklist persiapan workshop.** Buat halaman yang dapat menambah, menandai, dan menghapus item.

- Pilih elemen dengan `querySelector` dan daftarkan event submit melalui `addEventListener`. Cegah reload halaman, trim input, dan tolak judul kosong.
- Buat elemen baru dengan `createElement` dan isi judulnya dengan `textContent`. Gunakan class untuk gaya item selesai dan atribut `aria-pressed` pada tombol yang mengubah status.
- Tampilkan jumlah item aktif dan pesan saat daftar kosong. Perbarui keduanya setelah penambahan, perubahan status, atau penghapusan.

**Uji.** Tambah dua item, tandai satu selesai, tandai kembali aktif, lalu hapus keduanya. Jumlah aktif mengikuti perubahan dan pesan daftar kosong muncul kembali.

## File yang dibuat

index.html, script.js, style.css jika dipakai

## Panduan pengerjaan

1. Susun form, daftar, penghitung, dan pesan kosong.
2. Tangani submit, buat elemen secara dinamis, dan pasang handler pada tombol status serta hapus.
3. Perbarui penghitung dan pesan kosong pada setiap perubahan.

## Cara menjalankan

Buka `index.html` di browser.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Muat halaman | 0 aktif dan pesan kosong. | Lolos: penghitung menampilkan `0 item aktif` dan pesan `Belum ada item. Tambahkan persiapan pertama.` tampil; daftar berisi 0 item. |
| 2 | Submit spasi saja | jumlah tetap 0. | Lolos: input di-trim menjadi string kosong, tidak ada item ditambahkan, penghitung tetap `0 item aktif`, dan pesan `Judul tidak boleh kosong.` tampil. |
| 3 | Tambah Siapkan laptop dan Cek proyektor | 2 aktif. | Lolos: dua item muncul dengan judul sesuai, penghitung menjadi `2 item aktif`, dan pesan kosong tersembunyi. |
| 4 | Tandai satu selesai lalu aktifkan kembali | jumlah 1 lalu 2 dan aria-pressed berubah. | Lolos: item pertama mendapat class `selesai`, judul tercoret, tombol berubah menjadi `Aktifkan`, `aria-pressed="true"`, dan penghitung `1 item aktif`; saat diaktifkan kembali, `aria-pressed="false"`, tombol `Selesai`, dan penghitung `2 item aktif`. |
| 5 | Hapus keduanya | pesan kosong muncul. | Lolos: kedua item terhapus, penghitung `0 item aktif`, dan pesan kosong tampil kembali. URL tidak berubah (submit dicegah reload). |

## Bukti pengumpulan

Bukti utama ada di [`bukti/tampilan.png`](bukti/tampilan.png). Bukti tambahan: [`bukti/tampilan-kosong.png`](bukti/tampilan-kosong.png) dan [`bukti/tampilan-375.png`](bukti/tampilan-375.png).
n