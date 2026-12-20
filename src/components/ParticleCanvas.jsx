import { useEffect, useRef } from 'react';

const PARTICLE_COLORS = [
  '242, 229, 198', // Champagne Beige
  '242, 217, 160', // Sand Gold
  '196, 138, 128', // Soft Burgundy-Gold warmth
];

export default function ParticleCanvas({ count = 75 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const createParticle = (startY) => ({
      x: Math.random() * width,
      y: startY ?? Math.random() * height,
      r: 0.5 + Math.random() * 1.8,
      dx: (Math.random() - 0.5) * 0.28,
      dy: -0.14 - Math.random() * 0.24,
      alpha: 0.12 + Math.random() * 0.45,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
    });

    resize();
    const particles = Array.from({ length: count }, () => createParticle());

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;
        p.alpha -= 0.0007;

        if (p.y < -10 || p.alpha <= 0) {
          particles[i] = createParticle(height + 10);
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [count]);

  return <canvas id="particles-canvas" ref={canvasRef} aria-hidden="true" />;
}
