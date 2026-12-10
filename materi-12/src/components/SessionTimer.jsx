import { useEffect, useState } from 'react';
import CustomButton from './CustomButton.jsx';

function formatWaktu(totalDetik) {
  const menit = Math.floor(totalDetik / 60).toString().padStart(2, '0');
  const detik = (totalDetik % 60).toString().padStart(2, '0');
  return `${menit}:${detik}`;
}

export default function SessionTimer() {
  const [detik, setDetik] = useState(0);
  const [aktif, setAktif] = useState(false);

  // Interval hanya hidup saat timer aktif; cleanup berjalan saat jeda
  // atau ketika komponen dilepas (mis. timer disembunyikan).
  useEffect(() => {
    if (!aktif) {
      return undefined;
    }

    const id = window.setInterval(() => {
      setDetik((nilai) => nilai + 1);
    }, 1000);

    return () => window.clearInterval(id);
  }, [aktif]);

  const mulai = () => {
    if (aktif) {
      return; // cegah interval ganda saat Mulai ditekan berulang
    }
    setAktif(true);
  };

  const jeda = () => {
    setAktif(false);
  };

  const reset = () => {
    setAktif(false);
    setDetik(0);
  };

  return (
    <div className="timer" id="timer-sesi">
      <div className="timer-display">
        <span className="timer-label">Waktu sesi</span>
        <span className="timer-sep" aria-hidden="true">·</span>
        <span className="timer-value" role="timer" data-testid="timer-value">
          {formatWaktu(detik)}
        </span>
      </div>

      <p className="timer-status" data-testid="timer-status" data-aktif={aktif}>
        <span className="titik" aria-hidden="true"></span>
        {aktif ? 'Berjalan' : 'Berhenti'}
      </p>

      <div className="timer-actions">
        <CustomButton onClick={mulai} disabled={aktif} variant="primary">
          Mulai
        </CustomButton>
        <CustomButton onClick={jeda} disabled={!aktif} variant="ghost">
          Jeda
        </CustomButton>
        <CustomButton
          onClick={reset}
          disabled={detik === 0 && !aktif}
          variant="soft"
        >
          Reset
        </CustomButton>
      </div>

      <p className="timer-hint">
        Satu interval berjalan pada satu waktu; menekan Mulai lagi tidak mempercepat hitungan.
      </p>
    </div>
  );
}
