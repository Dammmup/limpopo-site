import { useEffect, useRef } from 'react';

/** Шлейф из искорок и звёздочек за курсором (только мышь, уважает reduced-motion) */

const COLORS = ['#FFD166', '#FF9F7D', '#F78FB3', '#8BC99C', '#60A5FA', '#B794F4'];

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  color: string;
  star: boolean;
}

export default function CursorSparkles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canvas || !ctx || !finePointer || reduce) return;

    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();

    let sparks: Spark[] = [];
    let raf: number | null = null;
    let last = 0;

    const loop = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      sparks = sparks.filter((s) => s.life > 0);
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.04;
        s.life -= 0.025;
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.color;
        const r = s.r * Math.max(0, s.life);
        if (s.star) {
          ctx.beginPath();
          ctx.moveTo(s.x, s.y - r * 2);
          ctx.quadraticCurveTo(s.x, s.y, s.x + r * 2, s.y);
          ctx.quadraticCurveTo(s.x, s.y, s.x, s.y + r * 2);
          ctx.quadraticCurveTo(s.x, s.y, s.x - r * 2, s.y);
          ctx.quadraticCurveTo(s.x, s.y, s.x, s.y - r * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = sparks.length ? requestAnimationFrame(loop) : null;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const now = performance.now();
      if (now - last < 24) return;
      last = now;
      for (let i = 0; i < 2; i++) {
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 1.6,
          vy: (Math.random() - 0.5) * 1.6 - 0.4,
          r: 2 + Math.random() * 3,
          life: 1,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          star: Math.random() < 0.4,
        });
      }
      if (sparks.length > 160) sparks.splice(0, sparks.length - 160);
      if (raf == null) raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      if (raf != null) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 1990 }}
    />
  );
}
