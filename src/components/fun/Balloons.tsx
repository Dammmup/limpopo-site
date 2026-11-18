import { useCallback, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useConfetti } from './Confetti';
import { useAchievements } from './Achievements';

/** Воздушные шарики, которые поднимаются в hero-блоке и лопаются по клику */

const COLORS = ['#FF9F7D', '#FFD166', '#8BC99C', '#60A5FA', '#F78FB3', '#B794F4', '#5AB4AC'];
const STORAGE_KEY = 'balloons-popped';

interface Balloon {
  id: number;
  left: number;
  color: string;
  duration: number;
  delay: number;
  size: number;
  sway: number;
}

let seq = 0;
const makeBalloon = (initial = false): Balloon => ({
  id: ++seq,
  left: 4 + Math.random() * 88,
  color: COLORS[Math.floor(Math.random() * COLORS.length)],
  duration: 9 + Math.random() * 7,
  delay: initial ? Math.random() * 6 : Math.random() * 1.5,
  size: 46 + Math.random() * 28,
  sway: 10 + Math.random() * 24,
});

const readPopped = () => {
  try {
    return Number(localStorage.getItem(STORAGE_KEY) || 0);
  } catch {
    return 0;
  }
};

export default function Balloons({ count = 7 }: { count?: number }) {
  const reduce = useReducedMotion();
  const [balloons, setBalloons] = useState<Balloon[]>(() => Array.from({ length: count }, () => makeBalloon(true)));
  const [pops, setPops] = useState<{ id: number; x: number; y: number; color: string }[]>([]);
  const { fire } = useConfetti();
  const { unlock } = useAchievements();

  const replace = useCallback((id: number) => {
    setBalloons((list) => list.map((b) => (b.id === id ? makeBalloon() : b)));
  }, []);

  const pop = (b: Balloon, e: React.PointerEvent) => {
    fire(e.clientX, e.clientY, 36);
    setPops((p) => [...p, { id: b.id, x: e.clientX, y: e.clientY, color: b.color }]);
    replace(b.id);

    const total = readPopped() + 1;
    try {
      localStorage.setItem(STORAGE_KEY, String(total));
    } catch {
      /* приватный режим */
    }
    if (total === 1) unlock('Первый шарик! 🎈', 'Попробуй лопнуть ещё');
    if (total === 10) unlock('Ловкие пальчики ✨', '10 шариков лопнуто!');
    if (total === 30) unlock('Мастер шариков 🏆', '30 шариков — вот это да!');
    if (total === 100) unlock('Легенда детского сада 👑', '100 шариков! Ты точно не воспитатель?');
  };

  useEffect(() => {
    if (!pops.length) return;
    const t = window.setTimeout(() => setPops((p) => p.slice(1)), 700);
    return () => window.clearTimeout(t);
  }, [pops]);

  if (reduce) return null;

  return (
    <Box aria-hidden sx={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 1, pointerEvents: 'none' }}>
      {balloons.map((b) => (
        <motion.div
          key={b.id}
          initial={{ y: '100%' }}
          animate={{ y: '-35%' }}
          transition={{ duration: b.duration, delay: b.delay, ease: 'linear' }}
          onAnimationComplete={() => replace(b.id)}
          style={{ position: 'absolute', left: `${b.left}%`, top: 0, height: '100%' }}
        >
          <motion.div
            onPointerDown={(e) => pop(b, e)}
            animate={{ x: [0, b.sway, -b.sway, 0], rotate: [0, 4, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.12 }}
            style={{ pointerEvents: 'auto', cursor: 'pointer', width: b.size }}
          >
            <svg viewBox='0 0 60 90' width={b.size} style={{ overflow: 'visible', display: 'block' }}>
              <path d='M30 62 Q26 76 32 90' stroke='rgba(31,41,55,0.35)' strokeWidth='1.5' fill='none' />
              <ellipse cx='30' cy='30' rx='26' ry='31' fill={b.color} />
              <path d='M26 60 L34 60 L30 66 Z' fill={b.color} />
              <ellipse cx='20' cy='18' rx='6' ry='10' fill='rgba(255,255,255,0.45)' transform='rotate(-20 20 18)' />
            </svg>
          </motion.div>
        </motion.div>
      ))}
      <AnimatePresence>
        {pops.map((p) => (
          <motion.div
            key={`pop-${p.id}`}
            initial={{ scale: 0.4, opacity: 1 }}
            animate={{ scale: 2.4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              position: 'fixed',
              left: p.x - 30,
              top: p.y - 30,
              width: 60,
              height: 60,
              borderRadius: '50%',
              border: `4px solid ${p.color}`,
              pointerEvents: 'none',
            }}
          />
        ))}
      </AnimatePresence>
    </Box>
  );
}
