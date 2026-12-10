import { useTheme } from '../context/ThemeContext.jsx';

export default function Header() {
  const { tema, gelap, toggleTema } = useTheme();

  return (
    <header className="header" data-tema={tema} data-testid="header">
      <div className="header-bar">
        <p className="eyebrow">Materi 14 · React Data</p>

        <button
          type="button"
          className="tombol-tema"
          onClick={toggleTema}
          aria-pressed={gelap}
          data-testid="toggle-tema"
        >
          <span className="tombol-tema-ikon" aria-hidden="true">
            {gelap ? '☀' : '☾'}
          </span>
          {gelap ? 'Mode terang' : 'Mode gelap'}
        </button>
      </div>

      <h1>Buku Kontak</h1>
      <p className="deskripsi">
        Baca kontak dari fixture lokal, lalu tambah, edit, atau hapus tanpa
        backend. Tema terang dan gelap dibagikan lewat context.
      </p>
    </header>
  );
}
