import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Box, Button, Chip, IconButton, Typography } from '@mui/material';
import { ChevronLeft, ChevronRight, Close, Instagram, PlayArrow } from '@mui/icons-material';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import PageLayout from '../components/PageLayout';
import { gallery, galleryCategories, GalleryItem } from '../content/site';
import { galleryGradient } from '../shared/utils/gradients';

function Tile({ item, index, onOpen }: { item: GalleryItem; index: number; onOpen: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  // Превью видео: при наведении мышью ролик тихо проигрывается
  const preview = (play: boolean) => {
    const v = videoRef.current;
    if (!v) return;
    if (play) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      style={{ breakInside: 'avoid', marginBottom: 16 }}
    >
      <motion.button
        type='button'
        layoutId={`photo-${item.id}`}
        onClick={onOpen}
        onPointerEnter={(e) => e.pointerType === 'mouse' && preview(true)}
        onPointerLeave={() => preview(false)}
        whileHover={{ scale: 1.03, rotate: index % 2 ? 1.2 : -1.2 }}
        whileTap={{ scale: 0.97 }}
        aria-label={item.video ? `Видео: ${item.title}` : item.title}
        style={{
          width: '100%',
          aspectRatio: item.src ? (item.tall ? '9 / 14' : '4 / 5') : undefined,
          height: item.src ? undefined : item.tall ? 320 : 210,
          border: 0,
          padding: 0,
          cursor: 'zoom-in',
          borderRadius: 24,
          overflow: 'hidden',
          position: 'relative',
          background: item.src ? `url(${item.src}) center/cover` : galleryGradient(index),
          boxShadow: '0 10px 30px rgba(31,41,55,0.1)',
          display: 'block',
        }}
      >
        {!item.src && (
          <Box sx={{ fontSize: item.tall ? 96 : 72, lineHeight: 1 }}>
            <motion.span animate={{ y: [0, -8, 0] }} transition={{ duration: 3 + (index % 3), repeat: Infinity }} style={{ display: 'inline-block' }}>
              {item.emoji}
            </motion.span>
          </Box>
        )}
        {item.video && (
          <>
            <video
              ref={videoRef}
              src={item.video}
              poster={item.src}
              muted
              loop
              playsInline
              preload='none'
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <Box
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                width: 40,
                height: 40,
                borderRadius: '50%',
                bgcolor: 'rgba(0,0,0,0.45)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(4px)',
              }}
            >
              <PlayArrow />
            </Box>
          </>
        )}
        <Box
          sx={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            p: 2,
            textAlign: 'left',
            color: 'white',
            background: 'linear-gradient(transparent, rgba(0,0,0,0.45))',
          }}
        >
          <Typography sx={{ fontWeight: 800, fontSize: 16 }}>{item.title}</Typography>
          <Typography sx={{ fontSize: 12, opacity: 0.85, fontWeight: 700 }}>{item.category}</Typography>
        </Box>
      </motion.button>
    </motion.div>
  );
}

export default function Gallery() {
  const [category, setCategory] = useState(galleryCategories[0]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = gallery.filter((g) => category === galleryCategories[0] || g.category === category);
  const current = openIndex != null ? items[openIndex] : null;

  const step = useCallback(
    (dir: number) => setOpenIndex((i) => (i == null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (openIndex == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIndex, step]);

  return (
    <PageLayout title='Фотогалерея' emoji='📸' subtitle='Праздники, занятия и просто счастливые моменты' floaters={['📷', '🎉', '🌈', '💫', '🎨']}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
        {galleryCategories.map((c) => (
          <Chip
            key={c}
            label={c}
            onClick={() => setCategory(c)}
            color={category === c ? 'primary' : 'default'}
            sx={{ fontWeight: 800, height: 38, px: 1, borderRadius: 999, transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.06)' } }}
          />
        ))}
      </Box>

      <LayoutGroup>
        <Box sx={{ columnCount: { xs: 1, sm: 2, md: 3 }, columnGap: 2 }}>
          <AnimatePresence>
            {items.map((item, i) => (
              <Tile key={item.id} item={item} index={gallery.indexOf(item)} onOpen={() => setOpenIndex(i)} />
            ))}
          </AnimatePresence>
        </Box>

        {/* Портал в body: position: fixed не должен зависеть от анимированных родителей */}
        {createPortal(
        <AnimatePresence>
          {current && (
            <motion.div
              key='backdrop'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpenIndex(null)}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 1600,
                background: 'rgba(15,23,22,0.75)',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 16,
              }}
              role='dialog'
              aria-label={current.title}
            >
              <motion.div
                layoutId={`photo-${current.id}`}
                onClick={(e) => e.stopPropagation()}
                // у видео свайп мешал бы перематывать — листаем стрелками
                drag={current.video ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) step(1);
                  if (info.offset.x > 80) step(-1);
                }}
                style={{
                  ...(current.src
                    ? { height: 'min(84vh, 900px)', aspectRatio: '9 / 16', maxWidth: '100%' }
                    : { width: 'min(820px, 100%)', aspectRatio: '4 / 3', maxHeight: '80vh' }),
                  borderRadius: 28,
                  overflow: 'hidden',
                  position: 'relative',
                  background: current.src ? `url(${current.src}) center/contain no-repeat #000` : galleryGradient(gallery.indexOf(current)),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: current.video ? 'default' : 'grab',
                }}
              >
                {current.video && (
                  <video
                    key={current.id}
                    src={current.video}
                    poster={current.src}
                    controls
                    autoPlay
                    playsInline
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', background: '#000' }}
                  />
                )}
                {!current.src && (
                  <motion.span
                    key={current.id}
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                    style={{ fontSize: 'clamp(100px, 22vw, 200px)' }}
                  >
                    {current.emoji}
                  </motion.span>
                )}
                {/* у видео подпись сверху, чтобы не закрывать кнопки плеера */}
                <Box
                  sx={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    ...(current.video ? { top: 0, pb: 5 } : { bottom: 0 }),
                    p: 2.5,
                    color: 'white',
                    pointerEvents: 'none',
                    background: current.video ? 'linear-gradient(rgba(0,0,0,0.6), transparent)' : 'linear-gradient(transparent, rgba(0,0,0,0.6))',
                  }}
                >
                  <Typography sx={{ fontWeight: 800, fontSize: 20, lineHeight: 1.25 }}>{current.title}</Typography>
                  <Typography sx={{ opacity: 0.85, fontSize: 14 }}>
                    {current.category} · {openIndex! + 1} / {items.length}
                  </Typography>
                  {current.instagram && (
                    <Button
                      href={current.instagram}
                      target='_blank'
                      rel='noopener'
                      size='small'
                      startIcon={<Instagram />}
                      sx={{ mt: 1, pointerEvents: 'auto', color: 'white', bgcolor: 'rgba(255,255,255,0.18)', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }}
                    >
                      Открыть в Instagram
                    </Button>
                  )}
                </Box>
              </motion.div>
              <IconButton onClick={() => setOpenIndex(null)} aria-label='Закрыть' sx={{ position: 'fixed', top: 16, right: 16, bgcolor: 'rgba(255,255,255,0.9)', '&:hover': { bgcolor: 'white' } }}>
                <Close />
              </IconButton>
              {items.length > 1 && (
                <>
                  <IconButton
                    onClick={(e) => {
                      e.stopPropagation();
                      step(-1);
                    }}
                    aria-label='Предыдущее'
                    sx={{ position: 'fixed', left: 16, top: '50%', bgcolor: 'rgba(255,255,255,0.9)', '&:hover': { bgcolor: 'white' }, display: { xs: 'none', sm: 'flex' } }}
                  >
                    <ChevronLeft />
                  </IconButton>
                  <IconButton
                    onClick={(e) => {
                      e.stopPropagation();
                      step(1);
                    }}
                    aria-label='Следующее'
                    sx={{ position: 'fixed', right: 16, top: '50%', bgcolor: 'rgba(255,255,255,0.9)', '&:hover': { bgcolor: 'white' }, display: { xs: 'none', sm: 'flex' } }}
                  >
                    <ChevronRight />
                  </IconButton>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
        )}
      </LayoutGroup>
    </PageLayout>
  );
}
