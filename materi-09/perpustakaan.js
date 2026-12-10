#!/usr/bin/env node
'use strict';

/**
 * Peminjaman Buku — Materi 09 (Prototype dan OOP)
 *
 * Menjalankan: node perpustakaan.js [validasi]
 */

// ===== Kelas dasar =====
class Buku {
  // Private field: status pinjam tidak bisa diubah dari luar kelas.
  #dipinjam = false;

  constructor(kode, judul) {
    if (!Buku.validasiKode(kode)) {
      throw new Error(`Kode buku tidak valid: ${kode}`);
    }
    this.kode = kode;
    this.judul = judul;
  }

  // Static method: validasi format kode BK-001.
  static validasiKode(kode) {
    return typeof kode === 'string' && /^BK-\d{3}$/.test(kode);
  }

  // Method yang dioverride oleh subclass.
  durasiPinjam() {
    return 0;
  }

  jenis() {
    return 'Umum';
  }

  // Private method: validasi sebelum status diubah.
  #validasiPinjam() {
    if (this.#dipinjam) {
      return { ok: false, pesan: `${this.kode} sudah dipinjam.` };
    }
    return { ok: true };
  }

  // Private method: validasi sebelum status dikembalikan.
  #validasiKembali() {
    if (!this.#dipinjam) {
      return { ok: false, pesan: `${this.kode} belum dipinjam.` };
    }
    return { ok: true };
  }

  // Method publik: dipakai bersama lewat prototype.
  pinjam() {
    const cek = this.#validasiPinjam();
    if (!cek.ok) {
      console.log(cek.pesan);
      return false;
    }

    this.#dipinjam = true;
    console.log(`${this.kode} berhasil dipinjam.`);
    return true;
  }

  kembalikan() {
    const cek = this.#validasiKembali();
    if (!cek.ok) {
      console.log(cek.pesan);
      return false;
    }

    this.#dipinjam = false;
    console.log(`${this.kode} berhasil dikembalikan.`);
    return true;
  }

  get dipinjam() {
    return this.#dipinjam;
  }

  // Ringkasan dipanggil dengan cara yang sama untuk semua jenis buku.
  ringkasan() {
    return `${this.kode} · ${this.judul} · ${this.jenis()} · Maksimal ${this.durasiPinjam()} hari`;
  }
}

// ===== Turunan: buku fisik =====
class BukuFisik extends Buku {
  jenis() {
    return 'Fisik';
  }

  durasiPinjam() {
    return 7;
  }
}

// ===== Turunan: buku digital =====
class BukuDigital extends Buku {
  jenis() {
    return 'Digital';
  }

  durasiPinjam() {
    return 3;
  }
}

// ===== Skenario validasi tambahan =====
function jalankanValidasi() {
  console.log('=== Uji validasi kode ===');
  for (const kode of ['BK-001', 'BK-999', 'ABC', 'BK-01', 'bk-001']) {
    const hasil = Buku.validasiKode(kode);
    console.log(`${kode} -> ${hasil ? 'valid' : 'ditolak'}`);
  }

  try {
    new BukuFisik('ABC', 'Kode Salah');
  } catch (error) {
    console.log(`Constructor menolak ABC: ${error.message}`);
  }

  console.log('\n=== Uji status peminjaman ===');
  const buku = new BukuFisik('BK-004', 'Latihan CSS');
  buku.kembalikan(); // belum dipinjam -> ditolak
  buku.pinjam(); // pertama -> sukses
  buku.pinjam(); // kedua -> ditolak
  buku.kembalikan(); // -> sukses
  buku.pinjam(); // setelah kembali -> sukses lagi

  console.log('\n=== Durasi tiap jenis ===');
  const daftar = [
    new BukuFisik('BK-005', 'Buku Fisik'),
    new BukuDigital('BK-006', 'Buku Digital'),
  ];
  for (const item of daftar) {
    console.log(item.ringkasan());
  }
}

// ===== Program utama =====
function main() {
  const mode = (process.argv[2] || '').toLowerCase();

  if (mode === 'validasi') {
    jalankanValidasi();
    return;
  }

  const daftarBuku = [
    new BukuFisik('BK-001', 'Dasar HTML'),
    new BukuDigital('BK-002', 'Dasar JavaScript'),
  ];

  // Pemanggilan method yang sama dari satu array.
  for (const buku of daftarBuku) {
    console.log(buku.ringkasan());
  }

  const bukuFisik = daftarBuku[0];
  bukuFisik.pinjam(); // sukses
  bukuFisik.pinjam(); // ditolak: sudah dipinjam
  bukuFisik.kembalikan(); // sukses

  // Dua instance dari kelas yang sama berbagi method lewat prototype.
  const bukuFisikLain = new BukuFisik('BK-003', 'CSS Dasar');
  const berbagiMethod = bukuFisik.pinjam === bukuFisikLain.pinjam;
  console.log(`Method publik dibagi lewat prototype: ${berbagiMethod}.`);
}

main();
