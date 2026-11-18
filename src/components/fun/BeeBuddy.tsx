import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { useConfetti } from './Confetti';

/**
 * Пчёлка-компаньон: летает за курсором с опозданием, а когда мышь замирает —
 * улетает погулять по экрану. По клику делает сальто и что-нибудь говорит.
 */

const PHRASES = [
  'Жжж! Привет! 🍯',
  'Лови меня! 🐝',
  'А ты уже видел(а) режим дня? ⏰',
  'Сегодня в меню что-то вкусное 😋',
  'Попробуй лопнуть шарики наверху! 🎈',
  'Кликни по логотипу 5 раз 🤫',
  'Жжжж-жж! (это «спасибо» по-пчелиному)',
];

export default function BeeBuddy() {
  const [enabled, setEnabled] = useState(false);
  const [flip, setFlip] = useState(false);
  const [phrase, setPhrase] = useState<string | null>(null);
  const [spins, setSpins] = useState(0);
  const { fire } = useConfetti();

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 40, damping: 12, mass: 1.2 });
  const sy = useSpring(y, { stiffness: 40, damping: 12, mass: 1.2 });
  const lastMove = useRef(Date.now());
  const lastX = useRef(0);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    setEnabled(true);
    x.set(window.innerWidth - 120);
    y.set(window.innerHeight - 140);

    const onMove = (e: PointerEvent) => {
      lastMove.current = Date.now();
      // курсор рядом с пчёлкой — она замирает, и её можно «поймать» кликом
      if (Math.hypot(e.clientX - sx.get(), e.clientY - sy.get()) < 70) return;
      // держимся чуть в стороне, чтобы не перекрывать курсор
      x.set(e.clientX + 36);
      y.set(e.clientY + 28);
    };

    const wander = window.setInterval(() => {
      if (Date.now() - lastMove.current < 2500) return;
      x.set(80 + Math.random() * (window.innerWidth - 160));
      y.set(100 + Math.random() * (window.innerHeight - 200));
    }, 2200);

    const unsub = sx.on('change', (v) => {
      if (Math.abs(v - lastX.current) > 1.5) setFlip(v < lastX.current);
      lastX.current = v;
    });

    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.clearInterval(wander);
      unsub();
    };
  }, [x, y, sx, sy]);

  useEffect(() => {
    if (!phrase) return;
    const t = window.setTimeout(() => setPhrase(null), 2600);
    return () => window.clearTimeout(t);
  }, [phrase]);

  if (!enabled) return null;

  return (
    <motion.div
      style={{ position: 'fixed', left: 0, top: 0, x: sx, y: sy, zIndex: 1500, pointerEvents: 'none' }}
    >
      <AnimatePresence>
        {phrase && (
          <motion.div
            key={phrase}
            initial={{ opacity: 0, y: 8, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            style={{
              position: 'absolute',
              bottom: 46,
              left: '50%',
              translateX: '-50%',
              whiteSpace: 'nowrap',
              background: 'white',
              color: '#1F2937',
              padding: '8px 12px',
              borderRadius: 14,
              fontWeight: 700,
              fontSize: 13,
              boxShadow: '0 10px 30px rgba(31,41,55,0.18)',
            }}
          >
            {phrase}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        type='button'
        aria-label='Пчёлка'
        onClick={(e) => {
          setSpins((s) => s + 1);
          setPhrase(PHRASES[Math.floor(Math.random() * PHRASES.length)]);
          fire(e.clientX, e.clientY, 24);
        }}
        animate={{ y: [0, -6, 0], rotate: spins * 360 }}
        transition={{
          y: { duration: 0.5, repeat: Infinity, ease: 'easeInOut' },
          rotate: { type: 'spring', stiffness: 120, damping: 10 },
        }}
        style={{
          pointerEvents: 'auto',
          border: 0,
          background: 'transparent',
          cursor: 'pointer',
          fontSize: 34,
          lineHeight: 1,
          padding: 0,
          filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.18))',
        }}
      >
        <span style={{ display: 'inline-block', transform: flip ? 'scaleX(1)' : 'scaleX(-1)' }}>🐝</span>
      </motion.button>
    </motion.div>
  );
}
