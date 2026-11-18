import React from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Box, Button, Container, Grid, LinearProgress, Typography, useTheme } from '@mui/material';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, MotionValue } from 'framer-motion';
import { about, dailyRoutine, gallery, marqueeWords, news, tagline } from '../content/site';
import { navigation } from '../content/nav';
import { useSiteInfo } from '../app/SiteInfo';
import { useNow } from '../hooks/useNow';
import { useHolidays } from '../hooks/useHolidays';
import { routineNow, formatDate, daysUntil } from '../shared/utils/time';
import { BRAND_GRADIENT, BRAND_GRADIENT_DARK } from '../shared/theme';
import { SoftCard } from '../shared/components/ui';
import Balloons from '../components/fun/Balloons';
import { useConfetti } from '../components/fun/Confetti';
import { BouncyText, Counter, Floaty, Magnetic, Marquee, Reveal, Stagger, staggerChild, TiltCard, WaveDivider } from '../components/fun/motion';
import { EmojiCard } from '../components/common';
import { SectionTitle } from '../components/PageLayout';
import { galleryGradient } from '../shared/utils/gradients';

/** Элемент, который смещается за курсором — чем больше depth, тем сильнее */
function Parallax({ mx, my, depth, style, children }: { mx: MotionValue<number>; my: MotionValue<number>; depth: number; style?: React.CSSProperties; children: React.ReactNode }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return <motion.div style={{ position: 'absolute', x, y, ...style }}>{children}</motion.div>;
}

function Sun() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      whileHover={{ scale: 1.15 }}
      style={{ width: 150, height: 150, position: 'relative' }}
    >
      <svg viewBox='0 0 100 100' width='150' height='150'>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x='48' y='2' width='4' height='14' rx='2' fill='#FFD166' transform={`rotate(${i * 30} 50 50)`} />
        ))}
        <circle cx='50' cy='50' r='28' fill='#FFD166' />
        <circle cx='41' cy='46' r='3' fill='#1F2937' />
        <circle cx='59' cy='46' r='3' fill='#1F2937' />
        <path d='M40 56 Q50 66 60 56' stroke='#1F2937' strokeWidth='3' fill='none' strokeLinecap='round' />
        <circle cx='35' cy='55' r='4' fill='#FF9F7D' opacity='0.6' />
        <circle cx='65' cy='55' r='4' fill='#FF9F7D' opacity='0.6' />
      </svg>
    </motion.div>
  );
}

function Cloud({ width = 160, opacity = 0.9 }: { width?: number; opacity?: number }) {
  return (
    <svg viewBox='0 0 120 60' width={width} style={{ opacity }}>
      <ellipse cx='40' cy='38' rx='30' ry='20' fill='white' />
      <ellipse cx='70' cy='30' rx='32' ry='26' fill='white' />
      <ellipse cx='92' cy='40' rx='24' ry='17' fill='white' />
    </svg>
  );
}

const daysWord = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? 'день' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'дня' : 'дней');

/** Карточка «Что сейчас в саду» по реальному времени Алматы */
function LiveNowCard() {
  const { minutes, weekday } = useNow();
  const holidays = useHolidays();
  const now = routineNow(minutes, weekday, !!holidays.today);
  const next = now.status === 'during' ? dailyRoutine[now.index + 1] : now.status === 'before' ? dailyRoutine[0] : null;

  const headline =
    now.status === 'holiday'
      ? {
          emoji: holidays.today!.type === 'holiday' ? '🎉' : '🛋️',
          title: holidays.today!.type === 'holiday' ? holidays.today!.title : 'Сегодня выходной',
          text: holidays.today!.type === 'holiday' ? 'Праздник! Детский сад не работает — поздравляем!' : `${holidays.today!.description}. Сад не работает.`,
        }
      : now.status === 'weekend'
      ? { emoji: '🏖️', title: 'Сегодня выходной', text: 'Отдыхаем с семьёй и ждём всех в понедельник!' }
      : now.status === 'before'
        ? { emoji: '🌅', title: 'Сад скоро откроется', text: `Приём детей с ${dailyRoutine[0].start}` }
        : now.status === 'after'
          ? { emoji: '🌙', title: 'Все дома', text: 'Детский сад закрыт до утра. Сладких снов!' }
          : { emoji: now.item!.emoji, title: now.item!.title, text: `${now.item!.start} – ${now.item!.end}` };

  return (
    <TiltCard max={8}>
      <Box
        sx={{
          p: 3,
          borderRadius: '26px',
          bgcolor: 'rgba(255,255,255,0.95)',
          color: '#1F2937',
          boxShadow: '0 30px 80px rgba(15,23,22,0.25)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <motion.span
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            style={{ width: 10, height: 10, borderRadius: '50%', background: now.status === 'during' ? '#52B788' : '#F4A261', display: 'block' }}
          />
          <Typography sx={{ fontWeight: 800, fontSize: 13, letterSpacing: 1, textTransform: 'uppercase', color: '#6B7280' }}>
            Сейчас в саду
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <motion.div
            key={headline.emoji}
            initial={{ scale: 0, rotate: -40 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 12 }}
            style={{ fontSize: 56, lineHeight: 1 }}
          >
            {headline.emoji}
          </motion.div>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: 20, lineHeight: 1.2 }}>{headline.title}</Typography>
            <Typography sx={{ color: '#6B7280', fontWeight: 600 }}>{headline.text}</Typography>
          </Box>
        </Box>
        {now.status === 'during' && (
          <LinearProgress
            variant='determinate'
            value={now.progress * 100}
            sx={{ mt: 2.5, height: 10, borderRadius: '22px', bgcolor: '#E8F5F4', '& .MuiLinearProgress-bar': { borderRadius: '22px', background: BRAND_GRADIENT } }}
          />
        )}
        {next && (
          <Typography sx={{ mt: 2, fontWeight: 700, color: '#3D9A94' }}>
            Дальше: {next.emoji} {next.title} в {next.start}
          </Typography>
        )}
        {holidays.next && holidays.next.dateKey !== holidays.today?.dateKey && daysUntil(holidays.next.dateKey) > 0 && (
          <Box sx={{ mt: 2, px: 1.5, py: 1, borderRadius: '14px', bgcolor: '#FFF1C9', fontWeight: 700, fontSize: 14, display: 'flex', gap: 1, alignItems: 'center' }}>
            <motion.span animate={{ rotate: [0, -15, 15, 0] }} transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2 }}>🎉</motion.span>
            <span>
              {holidays.next.title} — через {daysUntil(holidays.next.dateKey)} {daysWord(daysUntil(holidays.next.dateKey))}
            </span>
          </Box>
        )}
        <Button component={RouterLink} to='/education/routine' size='small' sx={{ mt: 1.5, px: 0 }}>
          Весь режим дня →
        </Button>
      </Box>
    </TiltCard>
  );
}

function Hero() {
  const theme = useTheme();
  const info = useSiteInfo();
  const navigate = useNavigate();
  const { fire } = useConfetti();
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 15 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 15 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <Box
      onPointerMove={onMove}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        background: theme.palette.mode === 'dark' ? BRAND_GRADIENT_DARK : BRAND_GRADIENT,
        color: 'white',
        minHeight: { xs: 'auto', md: 'calc(100vh - 72px)' },
        display: 'flex',
        alignItems: 'center',
        pt: { xs: 6, md: 4 },
        pb: { xs: 12, md: 14 },
      }}
    >
      <Balloons />
      <Parallax mx={mx} my={my} depth={-40} style={{ right: '4%', top: '6%', zIndex: 0 }}>
        <Box sx={{ transform: { xs: 'scale(0.5)', md: 'none' }, transformOrigin: 'top right', opacity: { xs: 0.7, md: 1 } }}>
          <Sun />
        </Box>
      </Parallax>
      <Parallax mx={mx} my={my} depth={30} style={{ left: '-2%', top: '12%', zIndex: 0 }}>
        <Floaty amplitude={8} duration={7} rotate={0}>
          <Cloud width={180} opacity={0.35} />
        </Floaty>
      </Parallax>
      <Parallax mx={mx} my={my} depth={60} style={{ right: '28%', top: '4%', zIndex: 0 }}>
        <Floaty amplitude={6} duration={6} rotate={0} delay={1}>
          <Cloud width={120} opacity={0.25} />
        </Floaty>
      </Parallax>
      <Parallax mx={mx} my={my} depth={-70} style={{ left: '46%', bottom: '14%', zIndex: 0, fontSize: 38, opacity: 0.5 }}>
        <Floaty>⭐</Floaty>
      </Parallax>
      <Parallax mx={mx} my={my} depth={50} style={{ left: '8%', bottom: '18%', zIndex: 0, fontSize: 44, opacity: 0.5 }}>
        <Floaty delay={0.8}>🧸</Floaty>
      </Parallax>

      <Container maxWidth='lg' sx={{ position: 'relative', zIndex: 2, pointerEvents: 'none' }}>
        <Grid container spacing={5} alignItems='center'>
          <Grid item xs={12} md={7} sx={{ pointerEvents: 'auto' }}>
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 2,
                  py: 0.75,
                  borderRadius: 999,
                  bgcolor: 'rgba(255,255,255,0.18)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  fontWeight: 800,
                  fontSize: 14,
                  mb: 3,
                }}
              >
                🌻 Детский сад в Алматы
              </Box>
            </motion.div>
            <Typography
              component='h1'
              sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: { xs: 44, sm: 64, md: 84 }, lineHeight: 1, letterSpacing: '-0.03em' }}
            >
              <BouncyText text={info.name} delay={0.15} />
            </Typography>
            <Typography className='shimmer-text' sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: { xs: 22, md: 32 }, mt: 1.5 }}>
              {tagline}
            </Typography>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
              <Typography sx={{ mt: 2.5, fontSize: { xs: 16, md: 19 }, maxWidth: 560, opacity: 0.95 }}>{about.intro}</Typography>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 4 }}>
                <Magnetic>
                  <Button
                    size='large'
                    onClick={(e) => {
                      fire(e.clientX, e.clientY, 50);
                      window.setTimeout(() => navigate('/parents'), 450);
                    }}
                    sx={{
                      bgcolor: 'white',
                      color: '#3D9A94',
                      px: 3.5,
                      py: 1.5,
                      fontSize: 17,
                      fontWeight: 800,
                      borderRadius: '18px',
                      boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
                      '&:hover': { bgcolor: '#FFF8E1' },
                    }}
                  >
                    🎒 Хочу в садик!
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button
                    component={RouterLink}
                    to='/about'
                    size='large'
                    variant='outlined'
                    sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.6)', px: 3, py: 1.5, fontSize: 17, borderRadius: '18px', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.12)' } }}
                  >
                    Познакомиться
                  </Button>
                </Magnetic>
              </Box>
              <Typography sx={{ mt: 3, fontSize: 13, opacity: 0.75, fontWeight: 700 }}>
                Подсказка: шарики можно лопать 🎈
              </Typography>
            </motion.div>
          </Grid>
          <Grid item xs={12} md={5} sx={{ pointerEvents: 'auto' }}>
            <motion.div initial={{ opacity: 0, y: 40, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: 0.5, type: 'spring', stiffness: 120 }}>
              <LiveNowCard />
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

function Stats() {
  const { stats } = useSiteInfo();
  const items = [
    { emoji: '🧒', value: stats?.children, label: 'воспитанников' },
    { emoji: '🏠', value: stats?.groups, label: 'групп и кружков' },
    { emoji: '🍎', value: stats?.staff, label: 'педагогов' },
    { emoji: '🍽️', value: 4, label: 'приёма пищи в день' },
  ];
  return (
    <Container maxWidth='lg' sx={{ mt: { xs: -6, md: -9 }, position: 'relative', zIndex: 3 }}>
      <Stagger>
        <Grid container spacing={2}>
          {items.map((s) => (
            <Grid item xs={6} md={3} key={s.label}>
              <motion.div variants={staggerChild} whileHover={{ y: -8 }} style={{ height: '100%' }}>
                <SoftCard padding={3} sx={{ borderRadius: '26px', textAlign: 'center' }}>
                  <motion.div whileHover={{ scale: 1.3, rotate: 15 }} style={{ fontSize: 40 }}>
                    {s.emoji}
                  </motion.div>
                  <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: { xs: 34, md: 44 }, background: BRAND_GRADIENT, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1.1 }}>
                    {s.value != null ? <Counter value={s.value} /> : '…'}
                  </Typography>
                  <Typography color='text.secondary' sx={{ fontWeight: 700 }}>
                    {s.label}
                  </Typography>
                </SoftCard>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Stagger>
    </Container>
  );
}

const TILE_COLORS = ['#FFE3D6', '#DDF3E4', '#DCEBFF', '#FFF1C9', '#F3E4FF', '#FFDDE9', '#D9F2EF'];

function Explore() {
  const theme = useTheme();
  const tiles = navigation.filter((n) => n.to !== '/');
  return (
    <Container maxWidth='lg' sx={{ mt: 10 }}>
      <Reveal>
        <SectionTitle emoji='🧭'>Загляните в каждый уголок</SectionTitle>
      </Reveal>
      <Stagger>
        <Grid container spacing={2.5}>
          {tiles.map((t, i) => (
            <Grid item xs={6} sm={4} md={3} key={t.to}>
              <motion.div variants={staggerChild} style={{ height: '100%' }}>
                <Box
                  component={RouterLink}
                  to={t.to}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    height: '100%',
                    minHeight: 160,
                    p: 2.5,
                    borderRadius: '26px',
                    textDecoration: 'none',
                    color: '#1F2937',
                    bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : TILE_COLORS[i % TILE_COLORS.length],
                    ...(theme.palette.mode === 'dark' && { color: 'text.primary' }),
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'transform 0.3s cubic-bezier(.2,.9,.3,1.4), box-shadow 0.3s',
                    '&:hover': { transform: 'translateY(-6px) rotate(-1deg)', boxShadow: '0 20px 40px rgba(31,41,55,0.12)' },
                    '&:hover .tile-emoji': { transform: 'scale(1.5) rotate(-12deg) translate(-6px, -6px)' },
                  }}
                >
                  <Box className='tile-emoji' sx={{ fontSize: 44, transition: 'transform 0.35s cubic-bezier(.2,.9,.3,1.6)', alignSelf: 'flex-start' }}>
                    {t.emoji}
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 800, fontSize: 18, lineHeight: 1.2 }}>{t.label}</Typography>
                    {t.children && (
                      <Typography sx={{ fontSize: 13, opacity: 0.7, fontWeight: 600, mt: 0.5 }}>
                        {t.children.length} раздела →
                      </Typography>
                    )}
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Stagger>
    </Container>
  );
}

function LatestNews() {
  return (
    <Container maxWidth='lg' sx={{ mt: 10 }}>
      <Reveal>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 1 }}>
          <SectionTitle emoji='📰'>Новости</SectionTitle>
          <Button component={RouterLink} to='/news'>
            Все новости →
          </Button>
        </Box>
      </Reveal>
      <Stagger>
        <Grid container spacing={3}>
          {news.slice(0, 3).map((n, i) => (
            <Grid item xs={12} md={4} key={n.id}>
              <motion.div variants={staggerChild} style={{ height: '100%' }}>
                <TiltCard>
                  <Box component={RouterLink} to={`/news/${n.id}`} sx={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
                    <SoftCard padding={0} sx={{ borderRadius: '26px' }}>
                      <Box sx={{ height: 150, background: galleryGradient(i), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 72 }}>
                        <Floaty amplitude={6} delay={i * 0.4}>{n.emoji}</Floaty>
                      </Box>
                      <Box sx={{ p: 2.5 }}>
                        <Typography variant='caption' color='text.secondary' sx={{ fontWeight: 700 }}>
                          {formatDate(n.date)} · {n.tag}
                        </Typography>
                        <Typography variant='h6' sx={{ fontWeight: 800, lineHeight: 1.25, my: 0.75 }}>
                          {n.title}
                        </Typography>
                        <Typography color='text.secondary'>{n.excerpt}</Typography>
                      </Box>
                    </SoftCard>
                  </Box>
                </TiltCard>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Stagger>
    </Container>
  );
}

function GalleryStrip() {
  const reduce = useReducedMotion();
  const row = [...gallery, ...gallery];
  return (
    <Box sx={{ mt: 10, overflow: 'hidden' }}>
      <Container maxWidth='lg'>
        <Reveal>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 1 }}>
            <SectionTitle emoji='📸'>Жизнь в саду</SectionTitle>
            <Button component={RouterLink} to='/gallery'>
              Фотогалерея →
            </Button>
          </Box>
        </Reveal>
      </Container>
      <Box>
        <motion.div
          animate={reduce ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          style={{ display: 'flex', gap: 16, width: 'max-content', padding: '8px 0' }}
        >
          {row.map((g, i) => (
            <motion.div key={`${g.id}-${i}`} whileHover={{ scale: 1.08, rotate: i % 2 ? 2 : -2, zIndex: 2 }}>
              <Box
                component={RouterLink}
                to='/gallery'
                sx={{
                  width: g.src ? 170 : 220,
                  height: g.src ? 270 : 160,
                  borderRadius: '22px',
                  overflow: 'hidden',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                  color: '#1F2937',
                  background: g.src ? `url(${g.src}) center/cover` : galleryGradient(i),
                  boxShadow: '0 10px 30px rgba(31,41,55,0.1)',
                }}
              >
                {!g.src && (
                  <>
                    <Box sx={{ fontSize: 56 }}>{g.emoji}</Box>
                    <Typography sx={{ fontWeight: 800, fontSize: 14 }}>{g.title}</Typography>
                  </>
                )}
                {g.video && (
                  <Box sx={{ position: 'absolute', top: 10, right: 10, width: 32, height: 32, borderRadius: '50%', bgcolor: 'rgba(0,0,0,0.45)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>
                    ▶
                  </Box>
                )}
              </Box>
            </motion.div>
          ))}
        </motion.div>
      </Box>
    </Box>
  );
}

function CallToAction() {
  const theme = useTheme();
  const { fire } = useConfetti();
  return (
    <Container maxWidth='lg' sx={{ mt: 10 }}>
      <Reveal>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: '36px',
            p: { xs: 4, md: 7 },
            color: 'white',
            background: theme.palette.mode === 'dark' ? BRAND_GRADIENT_DARK : 'linear-gradient(135deg, #FF9F7D 0%, #F78FB3 50%, #B794F4 100%)',
            textAlign: 'center',
          }}
        >
          <Floaty style={{ position: 'absolute', left: '6%', top: '18%', fontSize: 48 }}>🎨</Floaty>
          <Floaty style={{ position: 'absolute', right: '8%', top: '12%', fontSize: 52 }} delay={0.6}>🪁</Floaty>
          <Floaty style={{ position: 'absolute', right: '16%', bottom: '10%', fontSize: 40 }} delay={1.2}>🧩</Floaty>
          <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: { xs: 28, md: 44 }, lineHeight: 1.15, position: 'relative' }}>
            Приходите знакомиться!
          </Typography>
          <Typography sx={{ mt: 1.5, fontSize: { xs: 16, md: 19 }, opacity: 0.95, maxWidth: 560, mx: 'auto', position: 'relative' }}>
            Покажем группы, познакомим с воспитателями и ответим на все вопросы.
          </Typography>
          <Magnetic>
            <Button
              component={RouterLink}
              to='/contacts'
              onClick={(e: React.MouseEvent) => fire(e.clientX, e.clientY, 60)}
              size='large'
              sx={{ mt: 4, bgcolor: 'white', color: '#B05C8A', px: 4, py: 1.5, fontSize: 17, fontWeight: 800, borderRadius: '18px', '&:hover': { bgcolor: '#FFF8E1' } }}
            >
              📍 Как нас найти
            </Button>
          </Magnetic>
        </Box>
      </Reveal>
    </Container>
  );
}

export default function Home() {
  const theme = useTheme();
  return (
    <Box>
      <Hero />
      <WaveDivider color={theme.palette.background.default} />
      <Stats />
      <Box sx={{ mt: 8, overflow: 'hidden' }}>
        <Marquee items={marqueeWords} />
      </Box>
      <Container maxWidth='lg' sx={{ mt: 8 }}>
        <Reveal>
          <SectionTitle emoji='✨'>Почему у нас хорошо</SectionTitle>
        </Reveal>
        <Stagger>
          <Grid container spacing={3}>
            {about.advantages.map((a) => (
              <Grid item xs={12} sm={6} md={4} key={a.title}>
                <EmojiCard emoji={a.emoji} title={a.title} text={a.text} />
              </Grid>
            ))}
          </Grid>
        </Stagger>
      </Container>
      <Explore />
      <LatestNews />
      <GalleryStrip />
      <CallToAction />
    </Box>
  );
}
