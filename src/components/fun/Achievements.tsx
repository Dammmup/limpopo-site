import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND_GRADIENT } from '../../shared/theme';
import { useConfetti } from './Confetti';

/**
 * Мини-«достижения» за пасхалки: всплывающая плашка + конфетти.
 * Здесь же Konami-код (↑↑↓↓←→←→BA) — включает радужный режим.
 */

interface Achievement {
  id: number;
  title: string;
  text?: string;
}

interface AchievementsApi {
  unlock: (title: string, text?: string) => void;
}

const AchievementsContext = createContext<AchievementsApi>({ unlock: () => {} });

export const useAchievements = () => useContext(AchievementsContext);

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export function AchievementsProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Achievement[]>([]);
  const [rainbow, setRainbow] = useState(false);
  const { rain } = useConfetti();
  const seq = useRef(0);

  const unlock = useCallback((title: string, text?: string) => {
    const id = ++seq.current;
    setItems((list) => [...list, { id, title, text }]);
    window.setTimeout(() => setItems((list) => list.filter((a) => a.id !== id)), 3800);
  }, []);

  useEffect(() => {
    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = key === KONAMI[pos] ? pos + 1 : key === KONAMI[0] ? 1 : 0;
      if (pos === KONAMI.length) {
        pos = 0;
        setRainbow(true);
        rain(220);
        unlock('Секретный код! 🌈', 'Радужный режим включён на 8 секунд');
        window.setTimeout(() => setRainbow(false), 8000);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [rain, unlock]);

  useEffect(() => {
    document.documentElement.classList.toggle('rainbow-mode', rainbow);
  }, [rainbow]);

  return (
    <AchievementsContext.Provider value={{ unlock }}>
      {children}
      <Box
        sx={{
          position: 'fixed',
          left: '50%',
          bottom: { xs: 16, sm: 28 },
          transform: 'translateX(-50%)',
          zIndex: 2100,
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          alignItems: 'center',
          pointerEvents: 'none',
          width: 'calc(100% - 32px)',
          maxWidth: 380,
        }}
        aria-live='polite'
      >
        <AnimatePresence>
          {items.map((a) => (
            <motion.div
              key={a.id}
              layout
              initial={{ opacity: 0, y: 40, scale: 0.8, rotate: -4 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              style={{ width: '100%' }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  px: 2,
                  py: 1.5,
                  borderRadius: '18px',
                  color: 'white',
                  background: BRAND_GRADIENT,
                  boxShadow: '0 16px 40px rgba(61, 154, 148, 0.4)',
                }}
              >
                <motion.span
                  animate={{ rotate: [0, -15, 15, -10, 10, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                  style={{ fontSize: 28 }}
                >
                  🏅
                </motion.span>
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontSize: 11, fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase', opacity: 0.85 }}>
                    Достижение
                  </Typography>
                  <Typography sx={{ fontWeight: 800, lineHeight: 1.2 }}>{a.title}</Typography>
                  {a.text && <Typography sx={{ fontSize: 13, opacity: 0.9 }}>{a.text}</Typography>}
                </Box>
              </Box>
            </motion.div>
          ))}
        </AnimatePresence>
      </Box>
    </AchievementsContext.Provider>
  );
}
