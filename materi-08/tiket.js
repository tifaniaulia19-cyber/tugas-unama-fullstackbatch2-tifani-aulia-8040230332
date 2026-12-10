#!/usr/bin/env node
'use strict';

/**
 * Penghitung Tiket Workshop — Materi 08
 * Function declaration, function expression, arrow function,
 * scope, closure, hoisting, dan this.
 *
 * Menjalankan: node tiket.js [validasi]
 */

// ===== Function expression: validasi jumlah =====
// Disimpan di const, sehingga tidak ikut ter-hoist seperti function declaration.
const validasiJumlah = function (jumlah, sisa) {
  if (!Number.isInteger(jumlah)) {
    return { ok: false, alasan: 'jumlah harus bilangan bulat' };
  }
  if (jumlah <= 0) {
    return { ok: false, alasan: 'jumlah harus lebih dari 0' };
  }
  if (jumlah > sisa) {
    return { ok: false, alasan: 'melebihi sisa kuota' };
  }
  return { ok: true };
};

// ===== Arrow function: format ringkasan =====
const formatRingkasan = (nama, jumlah, sisa) =>
  `${nama} — ${jumlah} tiket dipesan. Sisa ${sisa}.`;

const formatSisa = (nama, sisa) => `${nama} — Sisa ${sisa}.`;

const formatDitolak = (nama, jumlah, sisa) =>
  `${nama} — Pemesanan ${jumlah} tiket ditolak. Sisa ${sisa}.`;

// ===== Function declaration: pembentuk sesi =====
function buatSesi(nama, kuota) {
  // Kuota hidup di scope lokal fungsi dan hanya bisa diakses lewat closure.
  let sisa = kuota;

  return {
    nama,

    // Method biasa: this dipakai untuk membaca nama sesi.
    pesan(jumlah) {
      const cek = validasiJumlah(jumlah, sisa);

      if (!cek.ok) {
        return {
          berhasil: false,
          nama: this.nama,
          jumlah,
          sisa,
          alasan: cek.alasan,
        };
      }

      sisa -= jumlah;

      return {
        berhasil: true,
        nama: this.nama,
        jumlah,
        sisa,
      };
    },

    lihatSisa() {
      return { nama: this.nama, sisa };
    },
  };
}

// ===== Demo hoisting dalam blok terpisah =====
function demoHoisting() {
  // Declaration dipanggil sebelum deklarasinya ditulis -> berhasil karena hoisting.
  const hasilDeclaration = panggilDeclaration();

  let hasilExpression;
  try {
    // panggilExpression masih berada di Temporal Dead Zone (TDZ).
    hasilExpression = panggilExpression();
  } catch (error) {
    hasilExpression = error.name; // ReferenceError
  }

  console.log(
    `Hoisting — declaration ${hasilDeclaration}; expression menghasilkan ${hasilExpression}.`
  );

  function panggilDeclaration() {
    return 'berhasil';
  }

  const panggilExpression = function () {
    return 'berhasil';
  };
}

// ===== Skenario validasi tambahan =====
function jalankanValidasi() {
  const sesiUji = buatSesi('Sesi Uji', 5);
  const daftarUji = [0, 1.5, -1, '2', 2, 6];

  console.log('=== Uji validasi jumlah tiket ===');
  for (const jumlah of daftarUji) {
    const hasil = sesiUji.pesan(jumlah);
    const label = JSON.stringify(jumlah);

    if (hasil.berhasil) {
      console.log(`${label} -> diterima. Sisa ${hasil.sisa}.`);
    } else {
      console.log(`${label} -> ditolak (${hasil.alasan}). Sisa ${hasil.sisa}.`);
    }
  }
}

// ===== Program utama =====
function main() {
  const mode = (process.argv[2] || '').toLowerCase();

  if (mode === 'validasi') {
    jalankanValidasi();
    return;
  }

  const sesiA = buatSesi('Sesi A', 5);
  const sesiB = buatSesi('Sesi B', 3);

  // Dipanggil sebagai method object agar this merujuk sesi yang benar.
  const pesanA = sesiA.pesan(2);
  console.log(formatRingkasan(pesanA.nama, pesanA.jumlah, pesanA.sisa));

  const sisaB = sesiB.lihatSisa();
  console.log(formatSisa(sisaB.nama, sisaB.sisa));

  const tolakA = sesiA.pesan(4);
  if (!tolakA.berhasil) {
    console.log(formatDitolak(tolakA.nama, tolakA.jumlah, tolakA.sisa));
  }

  demoHoisting();
}

main();
