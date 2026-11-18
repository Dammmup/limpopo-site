import React from 'react';
import { Alert, Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { SoftCard } from '../shared/components/ui';
import { staggerChild, TiltCard } from './fun/motion';

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, #5AB4AC, #8BC99C)',
  'linear-gradient(135deg, #FF9F7D, #FFD166)',
  'linear-gradient(135deg, #60A5FA, #B794F4)',
  'linear-gradient(135deg, #F78FB3, #FF9F7D)',
  'linear-gradient(135deg, #8BC99C, #FFD166)',
];

const hash = (s: string) => Array.from(s).reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export const pickByName = <T,>(name: string, list: T[]): T => list[hash(name) % list.length];

export const initials = (fullName: string) =>
  fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

/** Фото или цветной кружок с инициалами */
export function PersonAvatar({ name, photo, size = 96 }: { name: string; photo?: string | null; size?: number }) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: '50%',
        flexShrink: 0,
        overflow: 'hidden',
        background: pickByName(name, AVATAR_GRADIENTS),
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '"Sora", sans-serif',
        fontWeight: 800,
        fontSize: size * 0.36,
        border: '4px solid white',
        boxShadow: '0 10px 24px rgba(31,41,55,0.15)',
      }}
    >
      {photo ? (
        <Box component='img' src={photo} alt={name} loading='lazy' sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        initials(name)
      )}
    </Box>
  );
}

/** Карточка «эмодзи + заголовок + текст» с наклоном */
export function EmojiCard({ emoji, title, text, children }: { emoji: string; title: string; text?: string; children?: React.ReactNode }) {
  return (
    <motion.div variants={staggerChild} style={{ height: '100%' }}>
      <TiltCard>
        <SoftCard padding={3} sx={{ borderRadius: '26px' }}>
          <motion.div
            whileHover={{ scale: 1.25, rotate: [0, -12, 12, 0] }}
            transition={{ duration: 0.5 }}
            style={{
              width: 64,
              height: 64,
              borderRadius: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 34,
              background: 'rgba(90,180,172,0.14)',
              marginBottom: 16,
            }}
          >
            {emoji}
          </motion.div>
          <Typography variant='h6' sx={{ fontWeight: 800, mb: 1, lineHeight: 1.25 }}>
            {title}
          </Typography>
          {text && <Typography color='text.secondary'>{text}</Typography>}
          {children}
        </SoftCard>
      </TiltCard>
    </motion.div>
  );
}

/** Три прыгающие точки вместо спиннера */
export function Loading({ label = 'Загружаем…' }: { label?: string }) {
  return (
    <Box sx={{ py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <Box sx={{ display: 'flex', gap: 1 }}>
        {['#5AB4AC', '#FFD166', '#FF9F7D'].map((c, i) => (
          <motion.span
            key={c}
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }}
            style={{ width: 14, height: 14, borderRadius: '50%', background: c, display: 'block' }}
          />
        ))}
      </Box>
      <Typography color='text.secondary' sx={{ fontWeight: 700 }}>
        {label}
      </Typography>
    </Box>
  );
}

export function ApiError({ text = 'Не удалось загрузить данные. Попробуйте обновить страницу чуть позже.' }: { text?: string }) {
  return (
    <Alert severity='info' sx={{ borderRadius: '18px', my: 2 }}>
      {text}
    </Alert>
  );
}

/** Пустое состояние с покачивающимся эмодзи */
export function Empty({ emoji = '🌤️', text }: { emoji?: string; text: string }) {
  return (
    <Box sx={{ py: 6, textAlign: 'center' }}>
      <motion.div animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 3, repeat: Infinity }} style={{ fontSize: 56 }}>
        {emoji}
      </motion.div>
      <Typography color='text.secondary' sx={{ mt: 1, fontWeight: 700 }}>
        {text}
      </Typography>
    </Box>
  );
}
