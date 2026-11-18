import { useRef, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useConfetti } from './fun/Confetti';
import { useAchievements } from './fun/Achievements';

/** Логотип; пасхалка — 5 быстрых кликов подряд устраивают конфетти-дождь */
export default function Logo({ name }: { name: string }) {
  const navigate = useNavigate();
  const { rain, fire } = useConfetti();
  const { unlock } = useAchievements();
  const clicks = useRef<number[]>([]);
  const [wiggle, setWiggle] = useState(0);

  const onClick = (e: React.MouseEvent) => {
    const now = Date.now();
    clicks.current = [...clicks.current.filter((t) => now - t < 1500), now];
    setWiggle((w) => w + 1);
    if (clicks.current.length >= 5) {
      clicks.current = [];
      rain();
      unlock('Нашёл секрет! 🤫', 'Логотип любит, когда по нему кликают');
    } else if (clicks.current.length >= 3) {
      fire(e.clientX, e.clientY, 14);
    }
    navigate('/');
  };

  return (
    <Box
      component='button'
      type='button'
      onClick={onClick}
      aria-label='На главную'
      sx={{ display: 'flex', alignItems: 'center', gap: 1.25, border: 0, background: 'none', color: 'inherit', cursor: 'pointer', p: 0, minWidth: 0 }}
    >
      <motion.div
        key={wiggle}
        animate={{ rotate: wiggle ? [0, -18, 14, -8, 0] : 0, scale: wiggle ? [1, 1.2, 1] : 1 }}
        transition={{ duration: 0.5 }}
        whileHover={{ rotate: 12, scale: 1.08 }}
        style={{
          width: 42,
          height: 42,
          borderRadius: 14,
          background: 'rgba(255,255,255,0.18)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 24,
          flexShrink: 0,
          border: '1px solid rgba(255,255,255,0.3)',
        }}
      >
        🌻
      </motion.div>
      <Box sx={{ textAlign: 'left', minWidth: 0 }}>
        <Typography
          sx={{
            fontFamily: '"Sora", "Nunito", sans-serif',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            fontSize: { xs: '1rem', sm: '1.15rem' },
            lineHeight: 1.1,
            whiteSpace: 'nowrap',
          }}
        >
          {name}
        </Typography>
        <Typography sx={{ fontSize: 11, opacity: 0.85, fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap' }}>
          детский сад
        </Typography>
      </Box>
    </Box>
  );
}
