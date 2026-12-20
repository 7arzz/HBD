import { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';

const CONFETTI_COLORS = ['#F2E5C6', '#F2D9A0', '#75162D', '#560B18', '#C9A15D'];

export default function GiftSection({ onOpened }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const timerRef = useRef(null);
  const secondBurstRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (secondBurstRef.current) clearTimeout(secondBurstRef.current);
    };
  }, []);

  const handleOpenGift = () => {
    if (isOpen) return;
    setIsOpen(true);
    setIsShaking(true);

    setTimeout(() => setIsShaking(false), 450);

    confetti({
      particleCount: 120,
      spread: 92,
      origin: { y: 0.55 },
      colors: CONFETTI_COLORS,
    });

    secondBurstRef.current = setTimeout(() => {
      confetti({
        particleCount: 75,
        spread: 70,
        angle: 60,
        origin: { x: 0.1, y: 0.55 },
        colors: CONFETTI_COLORS,
      });
      confetti({
        particleCount: 75,
        spread: 70,
        angle: 120,
        origin: { x: 0.9, y: 0.55 },
        colors: CONFETTI_COLORS,
      });
    }, 280);

    timerRef.current = setTimeout(() => {
      onOpened();
    }, 1500);
  };

  return (
    <section
      id="gift"
      className={`section gift-section${isShaking ? ' shake' : ''}`}
    >
      <p className="gift-lead">Ada sesuatu yang spesial buat kamu</p>

      <button
        type="button"
        className={`gift-box${isOpen ? ' open' : ''}`}
        onClick={handleOpenGift}
        aria-label="Buka kotak hadiah"
      >
        <div className="gift-sparkles" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="gift-bow" aria-hidden="true">
          <div className="bow-left" />
          <div className="bow-right" />
          <div className="bow-center" />
        </div>
        <div className="gift-lid" aria-hidden="true" />
        <div className="gift-ribbon vertical" aria-hidden="true" />
        <div className="gift-ribbon horizontal" aria-hidden="true" />
        <div className="gift-body" aria-hidden="true">
          <div className="gift-glow" />
        </div>
      </button>

      <span className="hint">klik kotak hadiahnya</span>
    </section>
  );
}
