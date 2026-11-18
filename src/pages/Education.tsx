import { useState } from 'react';
import { Box, Chip, Grid, Tab, Tabs, Typography, useTheme } from '@mui/material';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import PageLayout, { SectionTitle } from '../components/PageLayout';
import { EmojiCard } from '../components/common';
import { Reveal, Stagger } from '../components/fun/motion';
import { SoftCard } from '../shared/components/ui';
import { BRAND_GRADIENT, brand } from '../shared/theme';
import { dailyRoutine, methodology, program, schedule, weekDays } from '../content/site';
import { useNow } from '../hooks/useNow';
import { useHolidays } from '../hooks/useHolidays';
import { routineNow, toMinutes } from '../shared/utils/time';

export function EducationProgram() {
  return (
    <PageLayout title='Образовательная программа' emoji='🎓' subtitle={program.intro} floaters={['📐', '🔬', '🎨', '📖', '🌍']}>
      <Reveal>
        <SectionTitle emoji='🧠'>Образовательные области</SectionTitle>
      </Reveal>
      <Stagger>
        <Grid container spacing={3}>
          {program.areas.map((a, i) => (
            <Grid item xs={12} sm={6} md={i < 2 ? 6 : 4} key={a.title}>
              <EmojiCard emoji={a.emoji} title={a.title} text={a.text} />
            </Grid>
          ))}
        </Grid>
      </Stagger>
      <Box sx={{ mt: 8 }}>
        <Reveal>
          <SectionTitle emoji='🧩'>Принципы работы</SectionTitle>
        </Reveal>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {program.principles.map((p, i) => (
            <motion.div
              key={p}
              initial={{ opacity: 0, scale: 0.5, rotate: i % 2 ? 6 : -6 }}
              whileInView={{ opacity: 1, scale: 1, rotate: i % 2 ? 1.5 : -1.5 }}
              whileHover={{ scale: 1.08, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 260, damping: 14, delay: i * 0.1 }}
            >
              <Box sx={{ px: 3, py: 2, borderRadius: '22px', background: BRAND_GRADIENT, color: 'white', fontWeight: 800, fontSize: 18, boxShadow: '0 12px 30px rgba(90,180,172,0.35)' }}>
                ✦ {p}
              </Box>
            </motion.div>
          ))}
        </Box>
      </Box>
    </PageLayout>
  );
}

/** Дуга «небо» с солнцем, которое движется по реальному времени */
function SkyArc({ minutes }: { minutes: number }) {
  const theme = useTheme();
  const reduce = useReducedMotion();
  const start = toMinutes(dailyRoutine[0].start);
  const end = toMinutes(dailyRoutine[dailyRoutine.length - 1].end);
  const t = Math.min(1, Math.max(0, (minutes - start) / (end - start)));
  const isDay = minutes >= start && minutes < end;
  // точка на полуэллипсе
  const angle = Math.PI * (1 - t);
  const cx = 100 + 80 * Math.cos(angle);
  const cy = 52 - 42 * Math.sin(angle);
  const dark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ position: 'relative', borderRadius: '26px', overflow: 'hidden', mb: 5, background: isDay ? (dark ? 'linear-gradient(180deg,#1E3A5F,#2A6B66)' : 'linear-gradient(180deg,#BEE3F8,#E8F5F4)') : 'linear-gradient(180deg,#0F172A,#1E293B)' }}>
      <svg viewBox='0 0 200 58' style={{ width: '100%', display: 'block' }}>
        <path d='M20 52 A80 42 0 0 1 180 52' fill='none' stroke={isDay ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.25)'} strokeWidth='0.6' strokeDasharray='1.5 1.5' />
        {dailyRoutine.map((r) => {
          const tt = (toMinutes(r.start) - start) / (end - start);
          const a = Math.PI * (1 - tt);
          return <circle key={r.start} cx={100 + 80 * Math.cos(a)} cy={52 - 42 * Math.sin(a)} r='0.9' fill='white' opacity='0.9' />;
        })}
        {!isDay &&
          Array.from({ length: 30 }).map((_, i) => (
            <motion.circle
              key={i}
              cx={(i * 37) % 200}
              cy={(i * 23) % 45}
              r={0.4 + (i % 3) * 0.2}
              fill='white'
              animate={reduce ? undefined : { opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 2 + (i % 4), repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        <rect x='0' y='52' width='200' height='6' fill={dark ? '#1A2422' : '#8BC99C'} />
      </svg>
      <motion.div
        initial={{ left: '10%', top: '90%' }}
        animate={{ left: `${cx / 2}%`, top: `${(cy / 58) * 100}%` }}
        transition={{ type: 'spring', stiffness: 40, damping: 14, delay: 0.3 }}
        style={{ position: 'absolute', translateX: '-50%', translateY: '-50%', fontSize: 'clamp(32px, 6vw, 56px)' }}
      >
        <motion.span animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} style={{ display: 'inline-block' }}>
          {isDay ? '☀️' : '🌙'}
        </motion.span>
      </motion.div>
      <Box sx={{ position: 'absolute', left: 16, top: 12, color: isDay && !dark ? '#1F2937' : 'white', fontWeight: 800, fontSize: 13 }}>{dailyRoutine[0].start}</Box>
      <Box sx={{ position: 'absolute', right: 16, top: 12, color: isDay && !dark ? '#1F2937' : 'white', fontWeight: 800, fontSize: 13 }}>{dailyRoutine[dailyRoutine.length - 1].end}</Box>
    </Box>
  );
}

export function EducationRoutine() {
  const { minutes, weekday } = useNow();
  const holidays = useHolidays();
  const now = routineNow(minutes, weekday, !!holidays.today);
  const dayOff = now.status === 'weekend' || now.status === 'holiday';

  return (
    <PageLayout title='Режим дня' emoji='⏰' subtitle='Солнышко показывает, что происходит в саду прямо сейчас (по времени Алматы)' floaters={['🥣', '😴', '🌳', '🎨']} maxWidth='md'>
      <Reveal>
        <SkyArc minutes={dayOff ? -1 : minutes} />
      </Reveal>
      {now.status === 'holiday' && (
        <Typography sx={{ textAlign: 'center', fontWeight: 800, mb: 4, fontSize: 18 }}>
          🎉 Сегодня {holidays.today!.type === 'holiday' ? holidays.today!.title : 'выходной (перенос)'} — сад не работает. Вот как проходит обычный день:
        </Typography>
      )}
      {now.status === 'weekend' && (
        <Typography sx={{ textAlign: 'center', fontWeight: 800, mb: 4, fontSize: 18 }}>🏖️ Сегодня выходной — вот как проходит обычный будний день:</Typography>
      )}
      <Box sx={{ position: 'relative', pl: { xs: 4, sm: 6 } }}>
        <Box sx={{ position: 'absolute', left: { xs: 14, sm: 22 }, top: 8, bottom: 8, width: 4, borderRadius: '8px', bgcolor: 'divider' }} />
        <Box sx={{ position: 'absolute', left: { xs: 14, sm: 22 }, top: 8, bottom: 8, width: 4 }}>
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            style={{ width: '100%', height: '100%', borderRadius: 2, background: BRAND_GRADIENT, transformOrigin: 'top' }}
          />
        </Box>
        {dailyRoutine.map((r, i) => {
          const current = now.index === i && now.status === 'during';
          const past = now.status === 'after' || (now.status === 'during' && i < now.index);
          return (
            <motion.div
              key={r.start}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 200, damping: 22 }}
            >
              <Box sx={{ position: 'relative', mb: 2 }}>
                <Box
                  sx={{
                    position: 'absolute',
                    left: { xs: -34, sm: -48 },
                    top: 18,
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    bgcolor: current ? '#FFD166' : past ? 'primary.main' : 'background.paper',
                    border: '4px solid',
                    borderColor: current ? '#FF9F7D' : 'primary.main',
                    zIndex: 1,
                  }}
                >
                  {current && (
                    <motion.span
                      animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                      style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: '3px solid #FF9F7D' }}
                    />
                  )}
                </Box>
                <motion.div whileHover={{ x: 8 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      p: 2,
                      borderRadius: '18px',
                      bgcolor: current ? undefined : 'background.paper',
                      background: current ? 'linear-gradient(135deg, #FFF1C9, #FFE3D6)' : undefined,
                      color: current ? '#1F2937' : 'text.primary',
                      boxShadow: current ? '0 16px 40px rgba(255,159,125,0.35)' : '0 4px 16px rgba(31,41,55,0.05)',
                      border: '1px solid',
                      borderColor: current ? '#FFD166' : 'divider',
                      opacity: past ? 0.6 : 1,
                      transform: current ? 'scale(1.03)' : 'none',
                    }}
                  >
                    <motion.div
                      animate={current ? { rotate: [0, -12, 12, 0], scale: [1, 1.15, 1] } : undefined}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      style={{ fontSize: 34, lineHeight: 1 }}
                    >
                      {r.emoji}
                    </motion.div>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography sx={{ fontWeight: 800, fontSize: 17, lineHeight: 1.25 }}>{r.title}</Typography>
                      {r.text && <Typography sx={{ opacity: 0.7, fontSize: 14 }}>{r.text}</Typography>}
                    </Box>
                    <Box sx={{ textAlign: 'right', flexShrink: 0 }}>
                      <Typography sx={{ fontWeight: 800, fontFamily: '"Sora", sans-serif', fontSize: 15 }}>{r.start}</Typography>
                      <Typography sx={{ opacity: 0.6, fontSize: 13, fontWeight: 700 }}>{r.end}</Typography>
                    </Box>
                    {current && <Chip label='сейчас' size='small' sx={{ bgcolor: '#FF9F7D', color: 'white', fontWeight: 800, display: { xs: 'none', sm: 'flex' } }} />}
                  </Box>
                </motion.div>
              </Box>
            </motion.div>
          );
        })}
      </Box>
    </PageLayout>
  );
}

const SUBJECT_COLORS: Record<string, string> = {
  Физкультура: '#DDF3E4',
  Музыка: '#F3E4FF',
  Английский: '#DCEBFF',
  'Казахский язык': '#FFF1C9',
  Рисование: '#FFE3D6',
  Лепка: '#FFE3D6',
  Аппликация: '#FFE3D6',
};

export function EducationSchedule() {
  const [tab, setTab] = useState(0);
  const { weekday } = useNow();
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';
  const group = schedule[tab];

  return (
    <PageLayout title='Расписание' emoji='🗓️' subtitle='Организованная учебная деятельность по дням недели' floaters={['📅', '✏️', '🎼', '🏃']}>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} variant='scrollable' scrollButtons='auto' sx={{ mb: 4 }}>
        {schedule.map((s) => (
          <Tab key={s.group} label={s.group} />
        ))}
      </Tabs>
      <AnimatePresence mode='wait'>
        <motion.div key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.25 }}>
          <Grid container spacing={2}>
            {weekDays.map((day, d) => {
              const today = weekday === d + 1;
              return (
                <Grid item xs={12} sm={6} md key={day}>
                  <SoftCard padding={2} sx={{ borderRadius: '22px', ...(today && { outline: `3px solid ${brand.coral500}` }) }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                      <Typography sx={{ fontWeight: 800, fontSize: 17 }}>{day}</Typography>
                      {today && <Chip label='сегодня' size='small' sx={{ bgcolor: brand.coral500, color: 'white', fontWeight: 800 }} />}
                    </Box>
                    {group.days[d].map((subject, i) => (
                      <motion.div
                        key={subject + i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: d * 0.06 + i * 0.05, type: 'spring', stiffness: 300, damping: 20 }}
                        whileHover={{ scale: 1.05, rotate: i % 2 ? 1 : -1 }}
                      >
                        <Box
                          sx={{
                            mb: 1,
                            px: 1.5,
                            py: 1.2,
                            borderRadius: '14px',
                            fontWeight: 700,
                            fontSize: 14.5,
                            bgcolor: dark ? 'rgba(255,255,255,0.06)' : SUBJECT_COLORS[subject] || '#E8F5F4',
                            display: 'flex',
                            gap: 1,
                          }}
                        >
                          <Box component='span' sx={{ opacity: 0.5, fontWeight: 800 }}>
                            {i + 1}.
                          </Box>
                          {subject}
                        </Box>
                      </motion.div>
                    ))}
                  </SoftCard>
                </Grid>
              );
            })}
          </Grid>
        </motion.div>
      </AnimatePresence>
      <Typography color='text.secondary' sx={{ mt: 3, fontWeight: 600 }}>
        Длительность занятия: 15–30 минут в зависимости от возраста. Между занятиями — перерывы и физминутки.
      </Typography>
    </PageLayout>
  );
}

export function EducationMaterials() {
  return (
    <PageLayout title='Методические материалы' emoji='🧩' subtitle='Как мы планируем работу и чем можем поделиться с родителями' floaters={['📚', '🗂️', '🎲', '🧪']}>
      <Stagger>
        <Grid container spacing={3}>
          {methodology.map((m) => (
            <Grid item xs={12} sm={6} md={4} key={m.title}>
              <EmojiCard emoji={m.emoji} title={m.title} text={m.text}>
                {m.file && (
                  <Box component='a' href={m.file} target='_blank' rel='noopener' sx={{ display: 'inline-block', mt: 2, fontWeight: 800, color: 'primary.main', textDecoration: 'none' }}>
                    Скачать →
                  </Box>
                )}
              </EmojiCard>
            </Grid>
          ))}
        </Grid>
      </Stagger>
    </PageLayout>
  );
}
