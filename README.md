# Template Pengumpulan Praktik UNAMA Batch 2

Nama: Tifani Aulia Putri

NIM: 8040230332

Kelas: FULLSTACK BATCH 2 MBKM

Buka README di folder materi, kerjakan source sesuai brief, lalu bandingkan hasil dengan contoh output. Folder bukti diisi setelah menjalankan pengujian.

| Folder | Materi | Panduan |
| --- | --- | --- |
| materi-01 | HTML dasar | [Buka README](materi-01/README.md) |
| materi-02 | HTML semantik dan form | [Buka README](materi-02/README.md) |
| materi-03 | CSS dasar | [Buka README](materi-03/README.md) |
| materi-04 | CSS layout dan responsif | [Buka README](materi-04/README.md) |
| materi-05 | Tailwind CSS dasar | [Buka README](materi-05/README.md) |
| materi-06 | Tailwind CSS lanjutan | [Buka README](materi-06/README.md) |
| materi-07 | JavaScript dasar | [Buka README](materi-07/README.md) |
| materi-08 | Function, scope, hoisting, closure, dan this | [Buka README](materi-08/README.md) |
| materi-09 | Prototype dan OOP | [Buka README](materi-09/README.md) |
| materi-10 | JavaScript asynchronous | [Buka README](materi-10/README.md) |
| materi-11 | DOM dan event | [Buka README](materi-11/README.md) |
| materi-12 | React dasar dan lifecycle | [Buka README](materi-12/README.md) |
| materi-13 | React hooks dan rendering | [Buka README](materi-13/README.md) |
| materi-14 | React pengelolaan data dan state | [Buka README](materi-14/README.md) |

## Materi 01 — Profil Mahasiswa

Buka file `materi-01/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Buka halaman | Satu `h1` "Tifani Aulia", empat `h2`, avatar lokal, biodata, keterampilan, target belajar, dan bagian kontak tampil. |
| Klik tautan Kontak | URL berakhiran `#kontak` dan halaman menggulir ke bagian kontak. |
| Klik tautan Portofolio GitHub | `https://github.com/` terbuka di tab baru dan merespons HTTP 200. |
| Ubah sementara jalur foto | Gambar gagal dimuat dan teks alternatif "Foto Tifani Aulia" tampil. |

[Bukti tampilan](materi-01/bukti/tampilan.png)

## Materi 02 — Pendaftaran Workshop

Buka file `materi-02/index.html` di browser, lalu isi formulir peserta.

| Skenario uji | Hasil aktual |
| --- | --- |
| Isi email `andi@` lalu submit | Submit tertahan karena validasi email bawaan browser aktif (`validity.typeMismatch`). |
| Isi data valid tanpa mencentang persetujuan | Submit tertahan karena checkbox wajib belum terisi (`validity.valueMissing`). |
| Isi data valid lalu submit | Halaman `terima-kasih.html` terbuka melalui GET dan menampilkan ringkasan nama, email, kelas, serta tipe peserta. |
| Putar audio dan video | Audio 8 detik dan video 6,21 detik termuat (`readyState` 4) serta kontrol pemutar berfungsi. |
| Periksa tabel jadwal | Tiga sesi tampil dengan `caption` dan empat header kolom: Waktu, Sesi, Materi, Pemateri. |

[Bukti tampilan](materi-02/bukti/tampilan.png)

## Materi 05 — Katalog Kelas

Masuk ke folder `materi-05`, jalankan `npm ci` lalu `npm start`. Biarkan watcher aktif sampai `src/output.css` terbentuk, lalu buka `src/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Buka halaman pada 375 px | Grid satu kolom (343 px) menampilkan 6 kartu vertikal, hero dan metadata tetap terbaca, tanpa scroll horizontal. |
| Perlebar ke 768 px | Breakpoint `sm:grid-cols-2` menampilkan 2 kolom (348 px per kartu); keenam kartu tetap tampil. |
| Perlebar ke 1280 px | `lg:grid-cols-3` menampilkan 3 kolom (346,7 px per kartu); enam kartu tersusun dua baris tanpa scroll horizontal. |
| Ubah `bg-blush-50` menjadi `bg-lime-50` pada `<body>`, simpan, lalu bangun ulang | Watcher mendeteksi perubahan dalam ±221 ms; computed `background-color` body berubah menjadi lime-50. Utility dikembalikan ke `bg-blush-50` setelah pengujian. |
| Klik tautan "Info pendaftaran" pada kartu | URL berakhiran `#pendaftaran`; bagian informasi pendaftaran tampil dengan `:target` aktif dan ring highlight. |

[Bukti tampilan 1280 px](materi-05/bukti/tampilan.png) · [375 px](materi-05/bukti/tampilan-375.png) · [768 px](materi-05/bukti/tampilan-768.png) · [Setelah klik pendaftaran](materi-05/bukti/pendaftaran.png)

## Materi 06 — Form Pendaftaran Tema Terang/Gelap

Masuk ke folder `materi-06`, jalankan `npm ci` lalu `npm start`. Biarkan watcher aktif sampai `src/output.css` terbentuk, lalu buka `src/index.html` di browser. Tema gelap dapat diuji dengan menambah atau menghapus class `dark` pada elemen `html`; tombol pengalih tema juga tersedia di form.

| Skenario uji | Hasil aktual |
| --- | --- |
| Buka tanpa class `dark` | Mode terang: body `rgb(255, 247, 251)`, teks `rgb(31, 24, 33)`, kartu putih, input putih, dan border `rgb(243, 215, 230)`. |
| Tambahkan class `dark` pada `html` | Mode gelap: body slate-950, teks slate-100, label dan bidang form berubah gelap; halaman tetap terbaca dan tidak ada scroll horizontal. |
| Tekan Tab sampai input nama | `:focus-visible` aktif, border input berubah menjadi brand, dan ring fokus 4 px `brand-ring/50` terlihat. |
| Isi email `andi@` | `validity.typeMismatch` bernilai `true`; border dan teks email berubah merah `rgb(225, 29, 72)`, pesan bantuan tersembunyi, dan pesan error tampil. |
| Klik pilihan React Dasar (penuh) | Radio `disabled`; klik paksa tidak membuatnya tercentang, kursor `not-allowed`, dan kartu beropacity 0,6. |
| Klik tombol pengalih tema | Class `dark` ditambahkan, `aria-pressed` menjadi `true`, dan label berubah menjadi "Tema terang". |

[Bukti tampilan terang](materi-06/bukti/tampilan.png) · [Gelap](materi-06/bukti/tampilan-gelap.png) · [Fokus keyboard](materi-06/bukti/tampilan-fokus.png) · [Email invalid](materi-06/bukti/tampilan-invalid.png) · [375 px](materi-06/bukti/tampilan-375.png)

## Materi 07 — Kasir Kantin

Masuk ke folder `materi-07` dan jalankan `node kasir.js`. Mode uji lain: `node kasir.js nonanggota`, `node kasir.js hapus-susu`, `node kasir.js validasi`, dan `node kasir.js katalog`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Anggota, roti 2 dan susu 1 | Subtotal Rp55.000, diskon Rp5.500, total Rp49.500; keluaran identik dengan `contoh-output.txt`. |
| Nonanggota, keranjang sama | Subtotal Rp55.000, diskon Rp0, total Rp55.000. |
| Hapus susu dengan `splice` | Subtotal Rp40.000, diskon Rp0, total Rp40.000. |
| Input `""`, `abc`, `0`, `-1`, `1.5` | Semua ditolak sebelum dihitung; 0 baris valid dan subtotal Rp0. |
| Tampilkan katalog | `filter` menampilkan 5 produk tersedia; Cokelat (`tersedia: false`) tidak ikut tampil. |

[Bukti output](materi-07/bukti/output.txt)

## Materi 08 — Penghitung Tiket Workshop

Masuk ke folder `materi-08` dan jalankan `node tiket.js`. Untuk melihat validasi tambahan, jalankan `node tiket.js validasi`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Sesi A kuota 5, sesi B kuota 3, pesan 2 tiket A | Sisa A=3 dan B=3; kuota kedua sesi independen karena tersimpan di closure masing-masing. |
| Pesan 4 tiket A | Ditolak, sisa A tetap 3. |
| Pesan `0`, `1.5`, `-1`, atau string `"2"` | Ditolak dengan alasan valid; sisa kuota tidak berubah. |
| Demo hoisting | Declaration yang dipanggil sebelum deklarasi berhasil; expression `const` menghasilkan `ReferenceError` yang ditangkap `try/catch`, sehingga demo selesai. |

[Bukti output](materi-08/bukti/output.txt)

## Materi 09 — Peminjaman Buku

Masuk ke folder `materi-09` dan jalankan `node perpustakaan.js`. Untuk validasi tambahan, jalankan `node perpustakaan.js validasi`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Kode `BK-001` dan `ABC` | `BK-001` valid, `ABC` ditolak; constructor melempar error untuk kode salah. |
| Kembalikan buku yang belum dipinjam | Ditolak: `BK-004 belum dipinjam.` |
| Pinjam buku dua kali | Pertama berhasil, kedua ditolak: `BK-004 sudah dipinjam.` |
| Kembalikan lalu pinjam lagi | Berhasil dipinjam kembali. |
| Bandingkan method dua instance `BukuFisik` | `true`; method publik dibagi lewat prototype. |
| Durasi tiap jenis | Fisik maksimal 7 hari, digital maksimal 3 hari. |

[Bukti output](materi-09/bukti/output.txt)

## Materi 11 — Checklist Persiapan Workshop

Buka `materi-11/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat halaman | `0 item aktif` dan pesan `Belum ada item. Tambahkan persiapan pertama.` tampil. |
| Submit hanya spasi | Jumlah tetap 0; item tidak ditambahkan dan pesan error tampil. |
| Tambah "Siapkan laptop" dan "Cek proyektor" | Dua item tampil, penghitung `2 item aktif`, pesan kosong tersembunyi. |
| Tandai satu selesai lalu aktifkan kembali | Jumlah `1` lalu `2` item aktif; `aria-pressed` berubah `true` → `false`, judul tercoret lalu normal. |
| Hapus kedua item | Jumlah `0 item aktif` dan pesan kosong muncul kembali; halaman tidak reload. |

[Bukti tampilan](materi-11/bukti/tampilan.png) · [Kondisi kosong](materi-11/bukti/tampilan-kosong.png) · [375 px](materi-11/bukti/tampilan-375.png)

## Materi 12 — Panel Sesi Belajar

Masuk ke folder `materi-12`, jalankan `npm ci` lalu `npm run dev`, kemudian buka alamat lokal yang dicetak Vite.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat halaman | Dua kartu mentor berbeda (Dinda · HTML/CSS dan Andi · JavaScript), salam "Halo, peserta!", dan timer `00:00` berstatus `Berhenti`. |
| Klik Mulai dua kali | Timer mencapai `00:03` dalam ±3,015 detik, jadi laju tetap ≈1 detik per detik; Mulai menjadi `disabled`. |
| Klik Jeda lalu tunggu | Angka berhenti di `00:03` dan tetap `00:03` setelah ±1,6 detik; status `Berhenti`. |
| Klik Reset | Timer `00:00`, status `Berhenti`, tombol Jeda dan Reset kembali `disabled`. |
| Sembunyikan saat aktif lalu tampilkan | Saat disembunyikan timer berjalan di `00:02`; setelah ditampilkan kembali timer `00:00` berstatus `Berhenti` dan tetap nol. |

[Bukti tampilan](materi-12/bukti/tampilan.png) · [375 px](materi-12/bukti/tampilan-375.png)

## Materi 13 — Pengelola Tugas

Masuk ke folder `materi-13`, jalankan `npm ci` lalu `npm run dev`, kemudian buka alamat lokal yang dicetak Vite.

| Skenario uji | Hasil aktual |
| --- | --- |
| Daftar baru | Pesan `Belum ada tugas.` tampil, daftar tidak dirender, dan ringkasan `0 tugas · 0 selesai`. |
| Tambah satu tugas | Baris `Belajar React` muncul, input dikosongkan, dan fokus kembali ke `#judul-baru`. |
| Klik Tambah 3 contoh | Jumlah menjadi 4 tugas; tugas pertama tetap ada dan ID `tugas-1` sampai `tugas-4` semuanya unik. |
| Cari `DOM` dan `dom` | Keduanya menampilkan hasil yang sama: `Latihan DOM` dan `Filter menampilkan 1 hasil.` |
| Cari teks yang tidak cocok | Pesan `Tidak ada tugas yang cocok.` tampil dengan 0 baris. |
| Tandai satu tugas | Hanya `Latihan useState` berubah menjadi selesai (`aria-pressed="true"`, tombol `Aktifkan`); baris lain tetap aktif. |

[Bukti tampilan](materi-13/bukti/tampilan.png) · [Kondisi kosong](materi-13/bukti/tampilan-kosong.png) · [Tanpa hasil](materi-13/bukti/tampilan-tidak-cocok.png) · [Satu selesai](materi-13/bukti/tampilan-selesai.png) · [375 px](materi-13/bukti/tampilan-375.png)

## Materi 14 — Buku Kontak

Masuk ke folder `materi-14`, jalankan `npm ci` lalu `npm run dev`, kemudian buka alamat lokal yang dicetak Vite. Kontak awal dibaca dari `public/contacts.json`.

Untuk mengulang kondisi khusus: ubah fixture menjadi `[]` lalu reload untuk daftar kosong; blokir `contacts.json` di DevTools → Network → Request blocking lalu reload untuk memunculkan error, kemudian lepas blokir dan klik **Coba lagi**; aktifkan throttling jaringan lalu reload untuk melihat loading.

| Skenario uji | Hasil aktual |
| --- | --- |
| Loading | Spinner dan teks `Memuat kontak...` tampil saat respons `contacts.json` ditunda 1,8 detik. |
| Gagal lalu retry | Request diblokir → `Gagal memuat kontak.` dengan detail `Tidak dapat menghubungi sumber data...` dan tombol `Coba lagi`; setelah blokir dilepas, retry memuat 2 kontak. |
| Fixture `[]` | Muncul `Belum ada kontak.` dengan badge `0 kontak`; daftar tidak dirender. |
| Nama kosong dan email `andi@` | Validasi menampilkan `Nama tidak boleh kosong.` dan `Format email tidak valid...`; tidak ada kontak baru. |
| Tambah lalu edit | Tambah Rina → 3 kontak; edit mengisi form dan setelah disimpan jumlah tetap 3 dengan `data-id` yang sama. |
| Hapus kontak terakhir | Setelah Dinda dan Andi dihapus, muncul `Belum ada kontak.` dengan badge `0 kontak`. |
| Ubah tema | Header dan panel berubah ke `data-tema="gelap"`; warna `h1` menjadi `rgb(252, 231, 243)`, kartu `rgb(45, 31, 47)`, body `rgb(23, 16, 25)`; tombol berubah menjadi `Mode terang`. |
| Muat ulang setelah perubahan | Daftar kembali ke 2 kontak dari fixture, membuktikan perubahan hanya tersimpan selama aplikasi aktif. |

[Bukti tampilan](materi-14/bukti/tampilan.png) · [Loading](materi-14/bukti/tampilan-loading.png) · [Error](materi-14/bukti/tampilan-error.png) · [Validasi](materi-14/bukti/tampilan-validasi.png) · [Edit](materi-14/bukti/tampilan-edit.png) · [Gelap](materi-14/bukti/tampilan-gelap.png) · [Kosong](materi-14/bukti/tampilan-kosong.png) · [Setelah hapus](materi-14/bukti/tampilan-setelah-hapus.png) · [375 px](materi-14/bukti/tampilan-375.png)

## Pengumpulan

Kumpulkan **satu repositori Git atau satu file ZIP** berisi 14 folder tugas. Gunakan nama `unama-batch-2-nim-nama`, misalnya `unama-batch-2-23100123-andi`.

### Struktur project

```text
unama-batch-2-nim-nama/
├── README.md
├── .gitignore
├── materi-01/        # HTML — Profil mahasiswa
├── materi-02/        # HTML — Pendaftaran workshop
├── materi-03/        # CSS — Kartu profil mentor
├── materi-04/        # CSS — Galeri proyek responsif
├── materi-05/        # Tailwind — Katalog kelas
├── materi-06/        # Tailwind — Form terang/gelap
├── materi-07/        # JavaScript — Kasir kantin
├── materi-08/        # JavaScript — Penghitung tiket
├── materi-09/        # JavaScript — Peminjaman buku
├── materi-10/        # JavaScript — Pencarian pengguna
├── materi-11/        # DOM — Checklist workshop
├── materi-12/        # React — Panel sesi belajar
├── materi-13/        # React — Pengelola tugas
└── materi-14/        # React — Buku kontak
```

### Isi tiap folder

| Folder | File yang dikumpulkan | Cara menjalankan |
| --- | --- | --- |
| `materi-01`–`materi-04` | `index.html`, halaman HTML pendukung, stylesheet untuk tugas CSS, serta aset yang dipakai | Buka `index.html` di browser |
| `materi-05`–`materi-06` | `package.json`, `package-lock.json`, `src/index.html`, `src/input.css`, dan aset yang dipakai | Jalankan `npm ci` lalu `npm start` dari folder tugas. Setelah CSS terbentuk, buka `src/index.html` |
| `materi-07`–`materi-10` | File JavaScript utama dan file data atau mock jika dipakai | Jalankan `node <nama-file>.js`. Untuk materi 10, sertakan contoh argumen seperti `node pengguna.js 1` |
| `materi-11` | `index.html`, `script.js`, dan CSS jika dipakai | Buka `index.html` di browser |
| `materi-12`–`materi-14` | `package.json`, `package-lock.json`, `index.html`, `src/`, dan konfigurasi Vite jika dipakai. Sertakan fixture JSON lokal untuk materi 14 | Jalankan `npm ci` lalu `npm run dev` dari folder tugas |

Simpan satu tangkapan layar di `bukti/tampilan.png` untuk setiap tugas antarmuka dan satu contoh keluaran di `bukti/output.txt` untuk setiap tugas konsol. Tambahkan `node_modules/` dan `dist/` ke `.gitignore`. Jika mengumpulkan ZIP, keluarkan kedua folder tersebut dari arsip.

### Isi README.md utama

Cantumkan **nama, NIM, dan kelas**. Buat satu bagian untuk setiap tugas yang berisi cara menjalankan, minimal dua skenario uji dengan hasil aktual, dan tautan relatif ke bukti. Untuk materi 10 dan 14, sertakan langkah untuk mengulang kondisi fetch berhasil dan gagal.

Contoh entri pengumpulan.

```markdown
## Materi 07 — Kasir Kantin

Masuk ke folder `materi-07` dan jalankan `node kasir.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Pembeli anggota dengan subtotal Rp55.000 | Diskon Rp5.500 dan total Rp49.500 |
| Pembeli nonanggota dengan subtotal Rp55.000 | Total Rp55.000 |

[Bukti output](materi-07/bukti/output.txt)
```

## Rubrik per tugas

| Aspek | Bobot | Yang diperiksa |
| --- | ---: | --- |
| Kelengkapan dan hasil | 40% | Fitur wajib berjalan dan hasil sesuai brief |
| Penerapan konsep materi | 30% | Konsep pertemuan terlihat jelas di source |
| Pengujian dan ketepatan perilaku | 20% | Skenario utama teruji, termasuk input salah atau state kosong jika relevan |
| Kerapian dan cara menjalankan | 10% | Struktur, penamaan, dan README mudah diikuti |
