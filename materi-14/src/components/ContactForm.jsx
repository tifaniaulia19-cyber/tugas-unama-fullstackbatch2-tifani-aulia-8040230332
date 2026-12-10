import { useState } from 'react';

const KATEGORI = ['Teman', 'Kampus', 'Kerja', 'Keluarga'];
const NILAI_AWAL = { nama: '', email: '', kategori: 'Teman' };

function validasi(nilai) {
  const error = {};
  const nama = nilai.nama.trim();
  const email = nilai.email.trim();

  if (nama === '') {
    error.nama = 'Nama tidak boleh kosong.';
  }

  if (email === '') {
    error.email = 'Email tidak boleh kosong.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error.email = 'Format email tidak valid (contoh: nama@domain.com).';
  }

  if (!KATEGORI.includes(nilai.kategori)) {
    error.kategori = 'Pilih kategori yang tersedia.';
  }

  return error;
}

export default function ContactForm({
  kontakDiedit = null,
  onSimpan,
  onBatalEdit,
}) {
  const modeEdit = Boolean(kontakDiedit);

  // Kontak yang diedit mengisi form. Komponen di-remount lewat key di App
  // ketika pilihan edit berubah, jadi nilai awal selalu sesuai.
  const [nilai, setNilai] = useState(() =>
    kontakDiedit
      ? {
          nama: kontakDiedit.nama,
          email: kontakDiedit.email,
          kategori: kontakDiedit.kategori,
        }
      : NILAI_AWAL
  );
  const [errors, setErrors] = useState({});

  const ubah = (field) => (event) => {
    const value = event.target.value;
    setNilai((sebelumnya) => ({ ...sebelumnya, [field]: value }));
    setErrors((sebelumnya) => {
      if (!sebelumnya[field]) return sebelumnya;
      const berikutnya = { ...sebelumnya };
      delete berikutnya[field];
      return berikutnya;
    });
  };

  const submit = (event) => {
    event.preventDefault();

    const hasil = validasi(nilai);
    setErrors(hasil);

    if (Object.keys(hasil).length > 0) {
      return;
    }

    onSimpan({
      nama: nilai.nama.trim(),
      email: nilai.email.trim(),
      kategori: nilai.kategori,
    });

    if (!modeEdit) {
      setNilai(NILAI_AWAL);
      setErrors({});
    }
  };

  return (
    <section
      className="kartu kartu--form"
      aria-labelledby="judul-form"
      data-testid="form-kontak"
    >
      <div className="kartu-head">
        <h2 id="judul-form">{modeEdit ? 'Edit kontak' : 'Tambah kontak'}</h2>
        {modeEdit && (
          <span className="chip chip--edit" data-testid="mode-edit">
            Mengubah {kontakDiedit.nama}
          </span>
        )}
      </div>

      <form className="form-kontak" onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="nama">Nama</label>
          <input
            id="nama"
            name="nama"
            type="text"
            placeholder="Nama lengkap"
            autoComplete="name"
            value={nilai.nama}
            onChange={ubah('nama')}
            aria-invalid={Boolean(errors.nama)}
            aria-describedby={errors.nama ? 'error-nama' : undefined}
          />
          {errors.nama && (
            <p className="error" id="error-nama" role="alert">
              {errors.nama}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="nama@domain.com"
            autoComplete="email"
            value={nilai.email}
            onChange={ubah('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
          />
          {errors.email && (
            <p className="error" id="error-email" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="kategori">Kategori</label>
          <select
            id="kategori"
            name="kategori"
            value={nilai.kategori}
            onChange={ubah('kategori')}
            aria-invalid={Boolean(errors.kategori)}
            aria-describedby={errors.kategori ? 'error-kategori' : undefined}
          >
            {KATEGORI.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.kategori && (
            <p className="error" id="error-kategori" role="alert">
              {errors.kategori}
            </p>
          )}
        </div>

        <div className="aksi-form">
          <button type="submit" className="tombol tombol--primary">
            {modeEdit ? 'Simpan perubahan' : 'Simpan'}
          </button>

          {modeEdit && (
            <button
              type="button"
              className="tombol tombol--ghost"
              onClick={onBatalEdit}
            >
              Batal
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
