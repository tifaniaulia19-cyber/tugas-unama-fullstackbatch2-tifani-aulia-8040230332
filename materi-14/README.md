# Materi 14 · React pengelolaan data dan state

**Proyek — Buku kontak interaktif.** Buat aplikasi yang membaca kontak awal dan mendukung tambah, edit, serta hapus kontak secara lokal.

- Gunakan custom hook `useContacts` untuk memuat data dengan `useEffect` dan `fetch`. Tampilkan loading, error beserta tombol coba lagi, daftar kosong, dan daftar berisi kontak. Sediakan fixture JSON lokal agar bisa didemokan tanpa API publik.
- Render daftar memakai `.map()` dengan ID stabil sebagai `key`. Buat controlled form untuk nama, email, dan kategori. Tampilkan error untuk nama kosong dan email tidak valid. Isi form ketika pengguna memilih edit.
- Gunakan `useReducer` dengan action pemuatan, tambah, edit, dan hapus. Gunakan `useContext` melalui provider untuk tema terang/gelap yang dibaca oleh header dan daftar kontak. Perubahan kontak cukup disimpan selama aplikasi aktif.

**Uji.** Peragakan loading, kegagalan dan retry, respons daftar kosong, submit invalid, penambahan valid, edit tanpa mengubah ID, penghapusan kontak terakhir, dan pengalih tema yang bekerja di kedua komponen.

## File yang dibuat

package.json, package-lock.json, index.html, src/, public/contacts.json

## Panduan pengerjaan

1. Isi fixture kontak dengan ID, nama, email, dan kategori.
2. Modelkan loading, sukses, error dan operasi kontak di reducer.
3. Panggil fetch dari custom hook dan hubungkan retry.
4. Buat controlled form untuk tambah/edit dan provider tema untuk dua komponen.
5. Dokumentasikan cara mengganti fixture menjadi array kosong dan cara mensimulasikan request gagal.

## Cara menjalankan

Dari folder tugas, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang dicetak Vite.

Lihat [contoh output](contoh-output.md) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Network throttling dan reload | loading terlihat. | Lolos: respons `contacts.json` ditunda 1,8 detik; panel menampilkan spinner dan teks `Memuat kontak...` sebelum dua kontak muncul. |
| 2 | Blokir URL contacts.json lalu reload | pesan error; buka blokir dan klik Coba lagi → daftar tampil. | Lolos: request di-abort sehingga tampil `Gagal memuat kontak.` dengan detail `Tidak dapat menghubungi sumber data...` dan tombol `Coba lagi`; setelah blokir dilepas, retry memuat kembali 2 kontak (Andi Pratama dan Dinda Putri). |
| 3 | Ubah fixture menjadi [] dan reload | kondisi kosong muncul. | Lolos: dengan `public/contacts.json` berisi `[]`, muncul `Belum ada kontak.` dan badge `0 kontak`; daftar tidak dirender. Fixture dikembalikan ke dua kontak setelah pengujian. |
| 4 | Submit nama kosong atau email andi@ | pesan validasi. | Lolos: submit dengan nama kosong dan email `andi@` menampilkan `Nama tidak boleh kosong.` serta `Format email tidak valid (contoh: nama@domain.com).`; tidak ada kontak baru. |
| 5 | Tambah lalu edit kontak | jumlah tetap saat edit dan ID stabil. | Lolos: menambah Rina Maharani menghasilkan 3 kontak; memilih Edit mengisi form dengan nama, email, dan kategori `Kerja`. Setelah nama diubah menjadi Rina Maharani Putri, jumlah tetap 3 dan `data-id` kontak tidak berubah. |
| 6 | Hapus kontak terakhir | daftar kosong. | Lolos: menghapus Dinda Putri lalu Andi Pratama; setelah kontak terakhir dihapus muncul `Belum ada kontak.` dengan badge `0 kontak`. |
| 7 | Ubah tema | header dan daftar mengikuti. | Lolos: tombol `Mode gelap` mengubah `data-tema` header dan panel menjadi `gelap`; warna `h1` berubah dari `rgb(36, 26, 32)` ke `rgb(252, 231, 243)`, kartu dari `rgb(255, 246, 250)` ke `rgb(45, 31, 47)`, dan body menjadi `rgb(23, 16, 25)`. Tombol berubah menjadi `Mode terang` dengan `aria-pressed="true"`; menekannya mengembalikan tema terang. |

## Demonstrasi kondisi khusus

- **Loading:** aktifkan throttling jaringan (misalnya Slow 3G) di DevTools lalu muat ulang halaman. Pada pengujian, respons `contacts.json` ditunda 1,8 detik sehingga spinner dan teks `Memuat kontak...` terlihat.
- **Daftar kosong:** ganti isi `public/contacts.json` menjadi `[]`, simpan, lalu muat ulang. Kondisi `Belum ada kontak.` akan muncul. Kembalikan fixture ke dua kontak semula setelah selesai.
- **Request gagal:** buka DevTools → Network → Request blocking, blokir `contacts.json`, lalu muat ulang. Pesan `Gagal memuat kontak.` dan tombol `Coba lagi` tampil. Lepas blokir dan tekan `Coba lagi` untuk memuat daftar kembali.
- **Perubahan lokal:** tambah/edit/hapus kontak hanya bertahan selama aplikasi aktif. Memuat ulang halaman mengembalikan daftar ke isi fixture.

## Bukti pengumpulan

Bukti utama ada di [`bukti/tampilan.png`](bukti/tampilan.png) — dua kontak awal pada tema terang. Bukti tambahan: [`tampilan-loading.png`](bukti/tampilan-loading.png), [`tampilan-error.png`](bukti/tampilan-error.png), [`tampilan-validasi.png`](bukti/tampilan-validasi.png), [`tampilan-edit.png`](bukti/tampilan-edit.png), [`tampilan-gelap.png`](bukti/tampilan-gelap.png), [`tampilan-kosong.png`](bukti/tampilan-kosong.png), [`tampilan-setelah-hapus.png`](bukti/tampilan-setelah-hapus.png), dan [`tampilan-375.png`](bukti/tampilan-375.png). Tidak ada error console maupun page error selama pengujian.
