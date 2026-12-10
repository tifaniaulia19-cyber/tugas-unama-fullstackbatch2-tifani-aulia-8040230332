import { useTheme } from '../context/ThemeContext.jsx';

function inisial(nama) {
  return nama
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((kata) => kata[0].toUpperCase())
    .join('');
}

export default function ContactList({
  status,
  contacts,
  error,
  retry,
  onEdit,
  onHapus,
  editingId,
}) {
  // Daftar kontak juga membaca tema dari context yang sama dengan header.
  const { tema } = useTheme();
  const memuat = status === 'idle' || status === 'loading';

  return (
    <section
      className="kartu kartu--daftar"
      aria-labelledby="judul-daftar"
      data-testid="panel-daftar"
      data-tema={tema}
    >
      <div className="kartu-head">
        <h2 id="judul-daftar">Daftar kontak</h2>
        {status === 'success' && (
          <span className="chip" data-testid="jumlah-kontak">
            {contacts.length} kontak
          </span>
        )}
      </div>

      {memuat && (
        <div className="status status--loading" data-testid="loading">
          <span className="spinner" aria-hidden="true"></span>
          <div>
            <p className="status-judul">Memuat kontak...</p>
            <p className="status-teks">Mengambil data dari fixture lokal.</p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="status status--error" data-testid="state-error" role="alert">
          <span className="status-ikon" aria-hidden="true">
            !
          </span>
          <div>
            <p className="status-judul">Gagal memuat kontak.</p>
            <p className="status-teks">{error}</p>
            <button
              type="button"
              className="tombol tombol--primary tombol--kecil"
              onClick={retry}
              data-testid="coba-lagi"
            >
              Coba lagi
            </button>
          </div>
        </div>
      )}

      {status === 'success' && contacts.length === 0 && (
        <div className="status status--kosong" data-testid="state-kosong">
          <span className="status-ikon" aria-hidden="true">
            ✉
          </span>
          <div>
            <p className="status-judul">Belum ada kontak.</p>
            <p className="status-teks">
              Tambahkan kontak pertama lewat form di samping.
            </p>
          </div>
        </div>
      )}

      {status === 'success' && contacts.length > 0 && (
        <ul
          className="daftar-kontak"
          data-testid="daftar-kontak"
          data-tema={tema}
        >
          {contacts.map((kontak) => (
            <li
              key={kontak.id}
              className={`kontak${editingId === kontak.id ? ' kontak--diedit' : ''}`}
              data-testid="kontak"
              data-id={kontak.id}
              data-tema={tema}
            >
              <span className="avatar" aria-hidden="true">
                {inisial(kontak.nama)}
              </span>

              <div className="info-kontak">
                <p className="nama-kontak" data-testid="nama-kontak">
                  {kontak.nama}
                </p>
                <a className="email-kontak" href={`mailto:${kontak.email}`}>
                  {kontak.email}
                </a>
                <span className="chip chip--kategori">{kontak.kategori}</span>
              </div>

              <div className="aksi-kontak">
                <button
                  type="button"
                  className="tombol tombol--ghost tombol--kecil"
                  onClick={() => onEdit(kontak)}
                  aria-label={`Edit ${kontak.nama}`}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="tombol tombol--hapus tombol--kecil"
                  onClick={() => onHapus(kontak.id)}
                  aria-label={`Hapus ${kontak.nama}`}
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
