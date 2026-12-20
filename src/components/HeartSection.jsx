import { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { CONFIG } from '../config.js';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const CONFETTI_COLORS = ['#F2E5C6', '#F2D9A0', '#75162D', '#560B18'];

export default function HeartSection({ onOpenLove, onGoClosing }) {
  const [showSurprise, setShowSurprise] = useState(false);

  const calendarCells = useMemo(() => {
    const firstDayOfMonth = new Date(CONFIG.year, CONFIG.monthIndex, 1).getDay();
    const totalDays = new Date(CONFIG.year, CONFIG.monthIndex + 1, 0).getDate();
    const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => ({
      type: 'empty',
      key: `empty-${i}`,
    }));
    const days = Array.from({ length: totalDays }, (_, i) => ({
      type: 'day',
      value: i + 1,
      key: `day-${i + 1}`,
    }));
    return [...blanks, ...days];
  }, []);

  const handleSpecialDay = () => {
    setShowSurprise(true);
    confetti({
      particleCount: 160,
      spread: 110,
      origin: { y: 0.6 },
      colors: CONFETTI_COLORS,
    });
  };

  return (
    <section id="heart" className="section heart-section">
      <div className="heart-emblem" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="54" height="54" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>

      <div className="calendar-full">
        <div className="calendar-title">{CONFIG.monthYear}</div>
        <div className="calendar-grid">
          {WEEKDAYS.map((day) => (
            <div className="day" key={day}>
              {day}
            </div>
          ))}

          {calendarCells.map((cell) => {
            if (cell.type === 'empty') {
              return <span className="date-cell empty" key={cell.key} />;
            }

            if (cell.value === CONFIG.specialDay) {
              return (
                <button
                  type="button"
                  key={cell.key}
                  className="date-cell special"
                  onClick={handleSpecialDay}
                  title="Klik tanggal spesial"
                >
                  {cell.value}
                </button>
              );
            }

            return (
              <span className="date-cell" key={cell.key}>
                {cell.value}
              </span>
            );
          })}
        </div>
      </div>

      <h2 className="heart-heading">Hari ini pasti spesial banget ya</h2>
      <p className="heart-copy">
        Maaf ya aku kasih hadiahnya telat...
        <br />
        tapi niatnya selalu yang terbaik buat kamu
      </p>

      {showSurprise && (
        <div className="surprise-note">
          <h3>Surprise kecil</h3>
          <p>
            Bukan soal jumlahnya,
            <br />
            tapi niatnya.
          </p>
        </div>
      )}

      <div className="heart-actions">
        <button type="button" className="btn-primary" onClick={onOpenLove}>
          Buka Pesan
        </button>
        <button type="button" className="btn-secondary" onClick={onGoClosing}>
          Penutup
        </button>
      </div>
    </section>
  );
}
