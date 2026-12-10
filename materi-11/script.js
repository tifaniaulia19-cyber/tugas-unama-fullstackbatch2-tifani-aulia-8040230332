'use strict';

// ===== Pilih elemen dengan querySelector =====
const form = document.querySelector('#form-item');
const input = document.querySelector('#judul');
const daftar = document.querySelector('#daftar');
const jumlah = document.querySelector('#jumlah');
const kosong = document.querySelector('#kosong');
const formError = document.querySelector('#form-error');

/**
 * Hitung item aktif (belum selesai), perbarui penghitung,
 * dan tampilkan pesan kosong bila daftar tidak berisi item.
 */
function perbaruiRingkasan() {
  const semuaItem = daftar.querySelectorAll('.item');
  let aktif = 0;

  semuaItem.forEach((item) => {
    if (!item.classList.contains('selesai')) {
      aktif += 1;
    }
  });

  jumlah.textContent = `${aktif} item aktif`;
  kosong.hidden = semuaItem.length > 0;
}

/**
 * Buat satu baris item secara dinamis.
 * Judul diisi memakai textContent agar aman dari HTML injection.
 */
function buatItem(judul) {
  const li = document.createElement('li');
  li.className = 'item';
  li.dataset.selesai = 'false';

  const ikon = document.createElement('span');
  ikon.className = 'ikon';
  ikon.setAttribute('aria-hidden', 'true');
  ikon.textContent = '○';

  const teks = document.createElement('span');
  teks.className = 'judul-item';
  teks.textContent = judul;

  const aksi = document.createElement('div');
  aksi.className = 'aksi';

  const tombolStatus = document.createElement('button');
  tombolStatus.type = 'button';
  tombolStatus.className = 'tombol-status';
  tombolStatus.setAttribute('aria-pressed', 'false');
  tombolStatus.setAttribute('aria-label', `Tandai ${judul} selesai`);
  tombolStatus.textContent = 'Selesai';

  const tombolHapus = document.createElement('button');
  tombolHapus.type = 'button';
  tombolHapus.className = 'tombol-hapus';
  tombolHapus.setAttribute('aria-label', `Hapus ${judul}`);
  tombolHapus.textContent = 'Hapus';

  // Toggle status selesai/aktif.
  tombolStatus.addEventListener('click', () => {
    const selesai = li.classList.toggle('selesai');
    li.dataset.selesai = String(selesai);
    ikon.textContent = selesai ? '✓' : '○';
    tombolStatus.textContent = selesai ? 'Aktifkan' : 'Selesai';
    tombolStatus.setAttribute('aria-pressed', String(selesai));
    tombolStatus.setAttribute(
      'aria-label',
      selesai ? `Aktifkan ${judul}` : `Tandai ${judul} selesai`
    );
    perbaruiRingkasan();
  });

  // Hapus item dari daftar.
  tombolHapus.addEventListener('click', () => {
    li.remove();
    perbaruiRingkasan();
    input.focus();
  });

  aksi.append(tombolStatus, tombolHapus);
  li.append(ikon, teks, aksi);

  return li;
}

// ===== Event submit =====
form.addEventListener('submit', (event) => {
  event.preventDefault(); // cegah reload halaman

  const judul = input.value.trim();

  if (judul === '') {
    formError.hidden = false;
    input.focus();
    return;
  }

  formError.hidden = true;
  daftar.append(buatItem(judul));
  input.value = '';
  input.focus();
  perbaruiRingkasan();
});

// Sembunyikan pesan error saat pengguna mulai mengetik lagi.
input.addEventListener('input', () => {
  formError.hidden = true;
});

// Kondisi awal: 0 item aktif dan pesan daftar kosong.
perbaruiRingkasan();
