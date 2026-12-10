#!/usr/bin/env node
'use strict';

/**
 * Kasir Kantin — Materi 07 (JavaScript dasar)
 *
 * Menjalankan: node kasir.js [mode]
 * Mode: anggota (default), nonanggota, hapus-susu, validasi, katalog
 */

// ===== Data statis: tidak berubah selama program berjalan =====
const KATALOG = [
  { id: 'roti', nama: 'Roti', harga: 20000, tersedia: true },
  { id: 'susu', nama: 'Susu', harga: 15000, tersedia: true },
  { id: 'kopi', nama: 'Kopi', harga: 8000, tersedia: true },
  { id: 'air', nama: 'Air Mineral', harga: 5000, tersedia: true },
  { id: 'mie', nama: 'Mie Instan', harga: 12000, tersedia: true },
  { id: 'cokelat', nama: 'Cokelat', harga: 10000, tersedia: false },
];

const BATAS_DISKON = 50000;
const PERSEN_DISKON = 0.1;

// ===== Utilitas =====

/** Format angka menjadi rupiah tanpa desimal, mis. 55000 -> "Rp55.000". */
function rupiah(angka) {
  return 'Rp' + angka.toLocaleString('id-ID');
}

/**
 * Konversi kuantitas ke angka sekaligus memvalidasi.
 * Menolak: kosong, bukan angka, pecahan, nol, dan negatif.
 * @returns {{ ok: true, nilai: number } | { ok: false, alasan: string }}
 */
function konversiKuantitas(nilai) {
  if (nilai === null || nilai === undefined) {
    return { ok: false, alasan: 'kosong' };
  }

  // Number('') dan Number('   ') bernilai 0, jadi cek string kosong lebih dulu.
  if (typeof nilai === 'string' && nilai.trim() === '') {
    return { ok: false, alasan: 'kosong' };
  }

  const angka = Number(nilai);

  if (!Number.isFinite(angka)) {
    return { ok: false, alasan: 'bukan angka' };
  }
  if (!Number.isInteger(angka)) {
    return { ok: false, alasan: 'pecahan' };
  }
  if (angka === 0) {
    return { ok: false, alasan: 'nol' };
  }
  if (angka < 0) {
    return { ok: false, alasan: 'negatif' };
  }

  return { ok: true, nilai: angka };
}

/**
 * Ubah keranjang menjadi baris transaksi memakai map(),
 * lalu pisahkan baris valid dan yang ditolak memakai filter().
 */
function prosesKeranjang(keranjang) {
  const hasil = keranjang.map((item) => {
    const produk = KATALOG.find((p) => p.id === item.id);

    if (!produk) {
      return { valid: false, nama: String(item.id), alasan: 'produk tidak dikenal' };
    }

    const cek = konversiKuantitas(item.kuantitas);
    if (!cek.ok) {
      return { valid: false, nama: produk.nama, alasan: cek.alasan };
    }

    return {
      valid: true,
      id: produk.id,
      nama: produk.nama,
      harga: produk.harga,
      kuantitas: cek.nilai,
      total: produk.harga * cek.nilai, // total tiap baris dihitung di map()
    };
  });

  return {
    baris: hasil.filter((b) => b.valid),
    ditolak: hasil.filter((b) => !b.valid),
  };
}

/** Tampilkan hanya produk yang tersedia memakai filter(). */
function tampilkanProdukTersedia() {
  const tersedia = KATALOG.filter((produk) => produk.tersedia);

  console.log('PRODUK TERSEDIA');
  for (let i = 0; i < tersedia.length; i += 1) {
    const produk = tersedia[i];
    const label = `${i + 1}. ${produk.nama}`;
    console.log(`${label.padEnd(18)}${rupiah(produk.harga)}`);
  }
}

/** Hitung subtotal dengan reduce(), lalu diskon dan total akhir. */
function hitungTotal(baris, anggota) {
  const subtotal = baris.reduce((jumlah, item) => jumlah + item.total, 0);

  // Diskon 10% hanya jika pembeli anggota DAN subtotal minimal Rp50.000.
  const subtotalCukup = subtotal >= BATAS_DISKON;
  const dapatDiskon = Boolean(anggota) && subtotalCukup;

  let diskon = 0;
  if (dapatDiskon) {
    diskon = Math.round(subtotal * PERSEN_DISKON);
  }

  let total = subtotal;
  total = total - diskon;

  return { subtotal, dapatDiskon, diskon, total };
}

/** Cetak struk memakai loop, dengan kolom harga rata kiri setelah label. */
function cetakStruk(baris, ringkasan) {
  console.log('STRUK KANTIN');

  for (const item of baris) {
    const label = `${item.nama} x${item.kuantitas}`;
    console.log(`${label.padEnd(13)}${rupiah(item.total)}`);
  }

  console.log(`${'Subtotal'.padEnd(13)}${rupiah(ringkasan.subtotal)}`);
  console.log(`${'Diskon'.padEnd(13)}${rupiah(ringkasan.diskon)}`);
  console.log(`${'Total'.padEnd(13)}${rupiah(ringkasan.total)}`);
}

/** Keranjang contoh: roti 2 dan susu 1, kuantitas sengaja berupa string. */
function buatKeranjangContoh() {
  const keranjang = [];
  keranjang.push({ id: 'roti', kuantitas: '2' }); // push menambah item
  keranjang.push({ id: 'susu', kuantitas: '1' });
  return keranjang;
}

/** Jalankan satu transaksi lengkap dan kembalikan ringkasannya. */
function jalankanTransaksi(keranjang, anggota, judul) {
  const { baris, ditolak } = prosesKeranjang(keranjang);

  if (judul) {
    console.log(`=== ${judul} ===`);
  }

  for (const item of ditolak) {
    console.log(`Ditolak: ${item.nama} — ${item.alasan}`);
  }

  const ringkasan = hitungTotal(baris, anggota);
  cetakStruk(baris, ringkasan);

  return { baris, ditolak, ...ringkasan };
}

// ===== Skenario pengujian =====

function skenarioAnggota() {
  jalankanTransaksi(buatKeranjangContoh(), true);
}

function skenarioNonanggota() {
  jalankanTransaksi(buatKeranjangContoh(), false);
}

function skenarioHapusSusu() {
  const keranjang = buatKeranjangContoh();

  // Hapus susu memakai splice.
  const posisiSusu = keranjang.findIndex((item) => item.id === 'susu');
  if (posisiSusu !== -1) {
    keranjang.splice(posisiSusu, 1);
  }

  jalankanTransaksi(keranjang, true, 'Susu dihapus');
}

function skenarioValidasi() {
  console.log('=== Uji validasi kuantitas ===');
  const nilaiUji = ['', '   ', 'abc', '0', '-1', '1.5', '2'];

  for (const nilai of nilaiUji) {
    const hasil = konversiKuantitas(nilai);
    const label = JSON.stringify(nilai);
    if (hasil.ok) {
      console.log(`${label.padEnd(8)} -> diterima (${hasil.nilai})`);
    } else {
      console.log(`${label.padEnd(8)} -> ditolak: ${hasil.alasan}`);
    }
  }

  console.log('\n=== Keranjang berisi input tidak valid ===');
  const keranjangUji = [
    { id: 'roti', kuantitas: '' },
    { id: 'susu', kuantitas: 'abc' },
    { id: 'kopi', kuantitas: '0' },
    { id: 'air', kuantitas: '-1' },
    { id: 'mie', kuantitas: '1.5' },
  ];

  const { baris, ditolak } = prosesKeranjang(keranjangUji);

  for (const item of ditolak) {
    console.log(`Ditolak: ${item.nama} — ${item.alasan}`);
  }

  const subtotal = baris.reduce((jumlah, item) => jumlah + item.total, 0);
  console.log(`Baris valid: ${baris.length}`);
  console.log(`Subtotal: ${rupiah(subtotal)} (tidak ada baris yang dihitung)`);
}

function main() {
  const mode = (process.argv[2] || 'anggota').toLowerCase();

  switch (mode) {
    case 'anggota':
    case 'contoh':
      skenarioAnggota();
      break;
    case 'nonanggota':
      skenarioNonanggota();
      break;
    case 'hapus-susu':
      skenarioHapusSusu();
      break;
    case 'validasi':
      skenarioValidasi();
      break;
    case 'katalog':
      tampilkanProdukTersedia();
      break;
    default:
      console.error(`Mode tidak dikenal: ${mode}`);
      console.error('Pilihan: anggota | nonanggota | hapus-susu | validasi | katalog');
      process.exitCode = 1;
  }
}

main();
