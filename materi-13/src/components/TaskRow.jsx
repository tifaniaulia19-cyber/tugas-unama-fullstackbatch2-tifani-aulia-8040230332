import { memo } from 'react';

/**
 * Baris tugas dibungkus memo agar hanya baris yang statusnya berubah
 * yang dirender ulang. Handler `onToggle` stabil dari useCallback di App.
 */
function TaskRow({ tugas, onToggle }) {
  return (
    <li
      className={`baris${tugas.selesai ? ' selesai' : ''}`}
      data-testid="task-row"
      data-id={tugas.id}
      data-selesai={tugas.selesai}
    >
      <span className="ikon" aria-hidden="true">
        {tugas.selesai ? '✓' : '○'}
      </span>

      <span className="judul-tugas">{tugas.judul}</span>

      <span className="chip">{tugas.kategori}</span>

      <button
        type="button"
        className="tombol-status"
        aria-pressed={tugas.selesai}
        aria-label={
          tugas.selesai
            ? `Aktifkan kembali ${tugas.judul}`
            : `Tandai ${tugas.judul} selesai`
        }
        onClick={() => onToggle(tugas.id)}
      >
        {tugas.selesai ? 'Aktifkan' : 'Selesai'}
      </button>
    </li>
  );
}

export default memo(TaskRow);
