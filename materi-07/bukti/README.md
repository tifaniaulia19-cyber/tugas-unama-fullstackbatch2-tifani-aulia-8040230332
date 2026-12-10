# Bukti pengerjaan

`output.txt` berisi keluaran aktual `node kasir.js` untuk lima mode:

- `anggota` — roti 2 dan susu 1, subtotal Rp55.000, diskon Rp5.500, total Rp49.500.
- `nonanggota` — keranjang sama, diskon Rp0, total Rp55.000.
- `hapus-susu` — susu dihapus dengan `splice`, subtotal dan total Rp40.000.
- `validasi` — input kosong, `abc`, `0`, `-1`, dan `1.5` ditolak sebelum dihitung.
- `katalog` — daftar produk yang tersedia hasil `filter`.
