import { useState } from 'react';
import Greeting from './components/Greeting.jsx';
import MentorCard from './components/MentorCard.jsx';
import CustomButton from './components/CustomButton.jsx';
import SessionTimer from './components/SessionTimer.jsx';

const MENTORS = [
  {
    id: 1,
    nama: 'Dinda',
    inisial: 'D',
    topik: 'HTML/CSS',
    bio: 'Merapikan struktur halaman dan tampilan yang responsif.',
    sesi: '12 sesi',
    rating: '4,9',
    className: 'mentor-card--pink',
    style: {
      '--accent': '#db2777',
      '--accent-soft': '#ffe4ef',
      '--accent-ink': '#9d174d',
    },
  },
  {
    id: 2,
    nama: 'Andi',
    inisial: 'A',
    topik: 'JavaScript',
    bio: 'Membantu logika, DOM, dan alur data di sisi browser.',
    sesi: '9 sesi',
    rating: '4,8',
    className: 'mentor-card--amber',
    style: {
      '--accent': '#b45309',
      '--accent-soft': '#fff1d6',
      '--accent-ink': '#92400e',
    },
  },
];

export default function App() {
  // Tombol tampil/sembunyikan dikelola di komponen induk.
  const [tampilTimer, setTampilTimer] = useState(true);

  return (
    <main className="halaman">
      <header className="header">
        <p className="eyebrow">Materi 12 · React Dasar</p>
        <Greeting pesan="Halo, peserta!" />
        <h1>Panel Sesi Belajar</h1>
        <p className="deskripsi">
          Kenali mentor yang mendampingi, lalu mulai hitung waktu sesi belajar.
          Timer bisa dijeda, direset, atau disembunyikan.
        </p>
      </header>

      <section className="bagian" aria-labelledby="judul-mentor">
        <div className="bagian-head">
          <h2 id="judul-mentor">Mentor sesi</h2>
          <span className="label-jumlah">2 mentor</span>
        </div>

        <div className="grid-mentor">
          {MENTORS.map((mentor) => (
            <MentorCard
              key={mentor.id}
              mentor={mentor}
              className={mentor.className}
              style={mentor.style}
            />
          ))}
        </div>
      </section>

      <section className="bagian" aria-labelledby="judul-timer">
        <div className="bagian-head">
          <h2 id="judul-timer">Timer sesi</h2>
          <CustomButton
            variant="outline"
            className="tombol-tampil"
            onClick={() => setTampilTimer((nilai) => !nilai)}
            aria-pressed={!tampilTimer}
            aria-controls="timer-sesi"
            data-testid="toggle-timer"
          >
            {tampilTimer ? 'Sembunyikan' : 'Tampilkan'}
          </CustomButton>
        </div>

        {tampilTimer ? (
          <SessionTimer />
        ) : (
          <p className="timer-sembunyi" id="timer-sesi">
            Timer disembunyikan. Saat ditampilkan lagi, waktu dimulai dari nol.
          </p>
        )}
      </section>

      <p className="catatan">Dibuat dengan React, Vite, dan JSX.</p>
    </main>
  );
}
