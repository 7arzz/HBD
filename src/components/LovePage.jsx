import { useCallback, useEffect, useRef, useState } from 'react';
import { CONFIG, LOVE_MESSAGES } from '../config.js';
import ParticleCanvas from './ParticleCanvas.jsx';

const HEART_COLORS = ['#F2E5C6', '#F2D9A0', '#E2C084', '#C98986', '#B04A5E'];

function generateHeartPoints(size) {
  const pts = [];
  for (let t = 0; t < 2 * Math.PI; t += 0.028) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);
    pts.push({ x: (x * size) / 18, y: -(y * size) / 18 });
  }
  return pts;
}

export default function LovePage({ onBack }) {
  const [currentCard, setCurrentCard] = useState(0);
  const [phase, setPhase] = useState('ring'); // ring | burst | rain | heart
  const [fallingHearts, setFallingHearts] = useState([]);
  const [heartCells, setHeartCells] = useState([]);
  const [visibleCount, setVisibleCount] = useState(0);
  const [heartFormed, setHeartFormed] = useState(false);

  const timersRef = useRef([]);
  const intervalRef = useRef(null);
  const heartRef = useRef(null);
  const touchStartRef = useRef(0);
  const cycleIdRef = useRef(0);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const schedule = useCallback((fn, delay) => {
    const id = setTimeout(fn, delay);
    timersRef.current.push(id);
    return id;
  }, []);

  const buildHeartCells = useCallback(() => {
    const el = heartRef.current;
    const baseSize = el
      ? Math.min(el.offsetWidth, el.offsetHeight)
      : Math.min(window.innerWidth * 0.56, window.innerHeight * 0.5, 400);
    const size = baseSize * 0.68;
    const pts = generateHeartPoints(size);
    const target = Math.min(pts.length, 210);
    const step = Math.max(1, Math.floor(pts.length / target));
    const fontSize = Math.max(8, Math.min(13, window.innerWidth / 82));

    const cells = [];
    for (let i = 0; i < pts.length && cells.length < target; i += step) {
      const p = pts[i];
      const color = HEART_COLORS[cells.length % HEART_COLORS.length];
      cells.push({
        id: `${cycleIdRef.current}-${cells.length}`,
        x: p.x,
        y: p.y,
        color,
        fontSize,
        speed: 20 + (cells.length % 3) * 6,
        dir: cells.length % 2 === 0 ? 'normal' : 'reverse',
        floatDur: 6 + (cells.length % 5),
      });
    }
    return cells;
  }, []);

  const startSequence = useCallback(() => {
    clearTimers();
    cycleIdRef.current += 1;
    const currentCycle = cycleIdRef.current;

    setPhase('ring');
    setFallingHearts([]);
    setHeartCells([]);
    setVisibleCount(0);
    setHeartFormed(false);

    // Phase 2: Burst
    schedule(() => {
      if (cycleIdRef.current !== currentCycle) return;
      setPhase('burst');

      // Phase 3: Heart rain
      schedule(() => {
        if (cycleIdRef.current !== currentCycle) return;
        setPhase('rain');
        let spawned = 0;
        const total = 44;

        intervalRef.current = setInterval(() => {
          if (cycleIdRef.current !== currentCycle) return;
          if (spawned >= total) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
            return;
          }
          const id = `${currentCycle}-h-${spawned}`;
          spawned += 1;
          const dur = 3.6 + Math.random() * 2.8;
          const heart = {
            id,
            left: 8 + Math.random() * 84,
            color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
            fontSize: 16 + Math.random() * 14,
            dur,
          };
          setFallingHearts((prev) => [...prev, heart]);

          schedule(() => {
            setFallingHearts((prev) => prev.filter((item) => item.id !== id));
          }, dur * 1000 + 150);
        }, 160);

        // Phase 4: Heart formation
        schedule(() => {
          if (cycleIdRef.current !== currentCycle) return;
          setPhase('heart');
          setFallingHearts([]);
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }

          const cells = buildHeartCells();
          setHeartCells(cells);
          setHeartFormed(true);

          cells.forEach((_, idx) => {
            schedule(() => {
              if (cycleIdRef.current !== currentCycle) return;
              setVisibleCount((prev) => Math.max(prev, idx + 1));
            }, 350 + idx * 14);
          });
        }, 6200);
      }, 750);
    }, 2000);
  }, [buildHeartCells, clearTimers, schedule]);

  useEffect(() => {
    document.title = `For You, ${CONFIG.name}`;
    startSequence();
    return clearTimers;
  }, [clearTimers, startSequence]);

  const goNext = useCallback(() => {
    setCurrentCard((prev) => Math.min(prev + 1, LOVE_MESSAGES.length - 1));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentCard((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, onBack]);

  const handleTouchStart = (e) => {
    touchStartRef.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    const diff = touchStartRef.current - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  const progressPct =
    LOVE_MESSAGES.length > 1
      ? (currentCard / (LOVE_MESSAGES.length - 1)) * 100
      : 100;

  return (
    <div className="love-page">
      <div className="love-bg-glow" aria-hidden="true" />
      <ParticleCanvas count={65} />

      {/* Top controls */}
      <button type="button" className="love-back-btn" onClick={onBack}>
        ← Kembali
      </button>
      <span className="love-hint-top">klik layar untuk ulang animasi</span>

      {/* Interactive animation scene */}
      <div
        className="love-scene"
        onClick={startSequence}
        role="presentation"
      >
        {phase === 'ring' && <div className="ring" />}
        {phase === 'burst' && <div className="particle-burst" />}

        {fallingHearts.map((heart) => (
          <div
            key={heart.id}
            className="falling-heart"
            style={{
              left: `${heart.left}%`,
              color: heart.color,
              fontSize: `${heart.fontSize}px`,
              animation: `fallingHeartAnim ${heart.dur}s linear forwards`,
            }}
          >
            ❤
          </div>
        ))}

        <div
          ref={heartRef}
          className={`big-heart${heartFormed ? ' formed' : ''}`}
          aria-hidden="true"
        >
          {heartCells.map((cell, idx) => (
            <div
              key={cell.id}
              className={`heart-cell${idx < visibleCount ? ' visible' : ''}`}
              style={{
                left: `calc(50% + ${cell.x}px)`,
                top: `calc(50% + ${cell.y}px)`,
                color: cell.color,
                fontSize: `${cell.fontSize}px`,
                animation:
                  idx < visibleCount
                    ? `gentleFloat ${cell.floatDur}s infinite ease-in-out, textRotation ${cell.speed}s linear infinite ${cell.dir}`
                    : undefined,
              }}
            >
              I love you
            </div>
          ))}
        </div>
      </div>

      {/* Swipeable message cards */}
      <div className="card-wrapper">
        <button
          type="button"
          className="nav-btn"
          onClick={goPrev}
          disabled={currentCard === 0}
          aria-label="Pesan sebelumnya"
        >
          ‹
        </button>

        <div
          className="card-container"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {LOVE_MESSAGES.map((msg, idx) => (
            <div
              key={idx}
              className={`msg-card${idx === currentCard ? ' active' : ''}`}
              aria-hidden={idx !== currentCard}
            >
              <span>{msg}</span>
            </div>
          ))}
          <span className="card-counter">
            {currentCard + 1} / {LOVE_MESSAGES.length}
          </span>
        </div>

        <button
          type="button"
          className="nav-btn"
          onClick={goNext}
          disabled={currentCard === LOVE_MESSAGES.length - 1}
          aria-label="Pesan berikutnya"
        >
          ›
        </button>
      </div>

      {/* Reading progress bar */}
      <div
        className="love-progress-bar"
        style={{ width: `${progressPct}%` }}
        aria-hidden="true"
      />
    </div>
  );
}
