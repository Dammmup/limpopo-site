import React, { createContext, useCallback, useContext, useEffect, useRef } from 'react';

/** Лёгкое конфетти на canvas без зависимостей: fire() — взрыв в точке, rain() — дождь */

const COLORS = ['#5AB4AC', '#8BC99C', '#FF9F7D', '#60A5FA', '#FFD166', '#F78FB3', '#B794F4'];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  spin: number;
  life: number;
  shape: 'rect' | 'circle' | 'star';
}

interface ConfettiApi {
  fire: (x: number, y: number, count?: number) => void;
  rain: (count?: number) => void;
}

const ConfettiContext = createContext<ConfettiApi>({ fire: () => {}, rain: () => {} });

export const useConfetti = () => useContext(ConfettiContext);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const drawStar = (ctx: CanvasRenderingContext2D, r: number) => {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? r : r / 2.2;
    const a = (Math.PI / 5) * i;
    ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
  }
  ctx.closePath();
  ctx.fill();
};

export function ConfettiProvider({ children }: { children: React.ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const frame = useRef<number | null>(null);

  const tick = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const dpr = window.devicePixelRatio || 1;

    particles.current = particles.current.filter((p) => p.life > 0 && p.y < window.innerHeight + 40);
    for (const p of particles.current) {
      p.vy += 0.18;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.spin;
      p.life -= 0.006;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.5));
      ctx.fillStyle = p.color;
      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'star') {
        drawStar(ctx, p.size / 1.6);
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
      ctx.restore();
    }

    frame.current = particles.current.length ? requestAnimationFrame(tick) : null;
  }, []);

  const start = useCallback(() => {
    if (frame.current == null) frame.current = requestAnimationFrame(tick);
  }, [tick]);

  const make = (x: number, y: number, vx: number, vy: number): Particle => {
    const r = Math.random();
    return {
      x,
      y,
      vx,
      vy,
      size: 6 + Math.random() * 8,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.3,
      life: 1,
      shape: r < 0.45 ? 'rect' : r < 0.8 ? 'circle' : 'star',
    };
  };

  const fire = useCallback(
    (x: number, y: number, count = 40) => {
      if (prefersReducedMotion()) return;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 7;
        particles.current.push(make(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed - 4));
      }
      start();
    },
    [start],
  );

  const rain = useCallback(
    (count = 160) => {
      if (prefersReducedMotion()) return;
      for (let i = 0; i < count; i++) {
        const p = make(Math.random() * window.innerWidth, -20 - Math.random() * 400, (Math.random() - 0.5) * 3, Math.random() * 2);
        p.life = 1.6;
        particles.current.push(p);
      }
      start();
    },
    [start],
  );

  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (frame.current != null) cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <ConfettiContext.Provider value={{ fire, rain }}>
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden
        style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 2000 }}
      />
    </ConfettiContext.Provider>
  );
}
