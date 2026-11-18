import React, { useEffect, useRef, useState } from 'react';
import { Box, SxProps, Theme } from '@mui/material';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { BRAND_GRADIENT } from '../../shared/theme';

/** Появление блока при прокрутке */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/** Контейнер, дети которого появляются лесенкой */
export const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export const staggerChild = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 220, damping: 22 } },
};

export function Stagger({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <motion.div
      variants={staggerParent}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, margin: '-40px' }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/** Полоса прогресса прокрутки под шапкой */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return (
    <motion.div
      style={{
        scaleX,
        transformOrigin: '0%',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 4,
        background: 'linear-gradient(90deg, #FFD166, #FF9F7D, #F78FB3, #B794F4, #60A5FA, #5AB4AC)',
        zIndex: 1400,
      }}
    />
  );
}

/** Счётчик, который «накручивается» при появлении на экране */
export function Counter({ value, duration = 1.6, suffix = '' }: { value: number; duration?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  );
}

/** 3D-наклон карточки за курсором с бликом */
export function TiltCard({
  children,
  max = 10,
  sx,
}: {
  children: React.ReactNode;
  max?: number;
  sx?: SxProps<Theme>;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [max, -max]), { stiffness: 200, damping: 18 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-max, max]), { stiffness: 200, damping: 18 });
  const glareX = useTransform(x, (v) => `${v * 100}%`);
  const glareY = useTransform(y, (v) => `${v * 100}%`);
  const glare = useTransform(
    [glareX, glareY] as any,
    ([gx, gy]: any) => `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.45), transparent 55%)`,
  );

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };
  const onLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <Box sx={{ perspective: 900, height: '100%', ...((sx as object) || {}) }}>
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        whileHover={reduce ? undefined : { scale: 1.03 }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d', height: '100%', position: 'relative', borderRadius: 24 }}
      >
        {children}
        <motion.div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 24,
            background: glare,
            pointerEvents: 'none',
            mixBlendMode: 'soft-light',
          }}
        />
      </motion.div>
    </Box>
  );
}

/** Кнопка/элемент, который «притягивается» к курсору */
export function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 250, damping: 15 });
  const y = useSpring(0, { stiffness: 250, damping: 15 });

  return (
    <motion.div
      style={{ x, y, display: 'inline-block' }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return;
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left - rect.width / 2) * strength);
        y.set((e.clientY - rect.top - rect.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Текст, буквы которого подпрыгивают при наведении */
export function BouncyText({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <Box component='span' sx={{ display: 'inline-block', whiteSpace: 'pre-wrap' }} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          initial={{ opacity: 0, y: 40, rotate: -12 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 16, delay: delay + i * 0.035 }}
          whileHover={{ y: -14, rotate: i % 2 ? 8 : -8, scale: 1.15, color: '#FFD166', transition: { type: 'spring', stiffness: 500, damping: 8 } }}
          style={{ display: 'inline-block', cursor: 'default' }}
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </Box>
  );
}

/** Анимированная волна-разделитель */
export function WaveDivider({ color, flip = false, height = 70 }: { color: string; flip?: boolean; height?: number }) {
  const reduce = useReducedMotion();
  const a = 'M0,40 C240,90 480,0 720,40 C960,80 1200,10 1440,40 L1440,100 L0,100 Z';
  const b = 'M0,50 C240,10 480,80 720,50 C960,20 1200,80 1440,50 L1440,100 L0,100 Z';
  return (
    <Box
      aria-hidden
      sx={{ lineHeight: 0, transform: flip ? 'rotate(180deg)' : undefined, mt: flip ? 0 : `-${height - 1}px`, position: 'relative', zIndex: 1 }}
    >
      <svg viewBox='0 0 1440 100' preserveAspectRatio='none' style={{ width: '100%', height }}>
        <motion.path
          fill={color}
          initial={{ d: a }}
          animate={reduce ? { d: a } : { d: [a, b, a] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    </Box>
  );
}

/** Бегущая строка */
export function Marquee({ items, speed = 28 }: { items: string[]; speed?: number }) {
  const reduce = useReducedMotion();
  const row = [...items, ...items];
  return (
    <Box sx={{ overflow: 'hidden', py: 2.5, background: BRAND_GRADIENT, color: 'white', transform: 'rotate(-1.5deg)', my: 4, mx: -2 }}>
      <motion.div
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
        style={{ display: 'flex', gap: 40, width: 'max-content' }}
      >
        {row.map((w, i) => (
          <Box
            key={i}
            component='span'
            sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: { xs: 22, md: 34 }, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 5 }}
          >
            {w} <span>{['✦', '☀', '❀', '★'][i % 4]}</span>
          </Box>
        ))}
      </motion.div>
    </Box>
  );
}

/** Покачивающийся/парящий элемент */
export function Floaty({
  children,
  amplitude = 12,
  duration = 4,
  delay = 0,
  rotate = 6,
  style,
}: {
  children: React.ReactNode;
  amplitude?: number;
  duration?: number;
  delay?: number;
  rotate?: number;
  style?: React.CSSProperties;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      animate={reduce ? undefined : { y: [0, -amplitude, 0], rotate: [0, rotate, 0, -rotate, 0] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
      style={style}
    >
      {children}
    </motion.div>
  );
}
