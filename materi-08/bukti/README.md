# Bukti pengerjaan

`output.txt` berisi keluaran aktual:

- `node tiket.js` — sesi A (kuota 5) dan B (kuota 3); pesan 2 tiket A menyisakan A=3 dan B=3; pesan 4 tiket A ditolak dan sisa tetap 3; demo hoisting menunjukkan declaration berhasil dan expression menghasilkan `ReferenceError` yang tertangani.
- `node tiket.js validasi` — jumlah `0`, `1.5`, `-1`, dan string `"2"` ditolak tanpa mengubah sisa kuota.
