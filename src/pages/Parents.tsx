import { useEffect, useMemo, useRef, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Checkbox, Chip, Grid, InputAdornment, LinearProgress, Tab, Tabs, TextField, Typography, useTheme } from '@mui/material';
import { Search as SearchIcon, Add as AddIcon } from '@mui/icons-material';
import { AnimatePresence, motion } from 'framer-motion';
import PageLayout, { SectionTitle } from '../components/PageLayout';
import { ApiError, EmojiCard, Empty, Loading } from '../components/common';
import { Counter, Floaty, Magnetic, Reveal, Stagger } from '../components/fun/motion';
import { useConfetti } from '../components/fun/Confetti';
import { useAchievements } from '../components/fun/Achievements';
import { SoftCard } from '../shared/components/ui';
import { BRAND_GRADIENT } from '../shared/theme';
import { admission, faq, nutrition, requiredDocuments } from '../content/site';
import { MealType, Meals, publicApi, usePublic, Weekday } from '../shared/api/public';
import { useNow } from '../hooks/useNow';
import { todayInKindergarten } from '../shared/utils/time';

export function ParentsAdmission() {
  return (
    <PageLayout title='Приём в детский сад' emoji='🎒' subtitle={admission.intro} floaters={['🎒', '🧸', '🍼', '🌟']}>
      <Reveal>
        <SectionTitle emoji='🗺️'>Путь в наш садик — {admission.steps.length} {admission.steps.length < 5 ? 'шага' : 'шагов'}</SectionTitle>
      </Reveal>
      <Box sx={{ position: 'relative' }}>
        {/* извилистая тропинка между шагами */}
        <Box sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <svg viewBox='0 0 1000 200' preserveAspectRatio='none' style={{ width: '100%', height: '100%' }}>
            <motion.path
              d='M60 100 C 180 10, 280 190, 400 100 S 620 10, 700 100 S 880 190, 960 100'
              fill='none'
              stroke='#FFD166'
              strokeWidth='6'
              strokeLinecap='round'
              strokeDasharray='2 16'
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: 'easeInOut' }}
            />
          </svg>
        </Box>
        <Grid container spacing={2} sx={{ position: 'relative' }}>
          {admission.steps.map((s, i) => (
            <Grid item xs={12} sm={6} md key={s.title}>
              <motion.div
                initial={{ opacity: 0, y: 40, rotate: i % 2 ? 4 : -4 }}
                whileInView={{ opacity: 1, y: i % 2 ? 24 : 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 160, damping: 16, delay: i * 0.18 }}
                whileHover={{ y: (i % 2 ? 24 : 0) - 10 }}
                style={{ height: '100%' }}
              >
                <SoftCard padding={2.5} sx={{ borderRadius: '26px', textAlign: 'center' }}>
                  <Box sx={{ width: 36, height: 36, borderRadius: '50%', background: BRAND_GRADIENT, color: 'white', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto' }}>
                    {i + 1}
                  </Box>
                  <Floaty amplitude={6} delay={i * 0.3} style={{ fontSize: 46, margin: '12px 0 4px' }}>
                    {s.emoji}
                  </Floaty>
                  <Typography sx={{ fontWeight: 800, fontSize: 17 }}>{s.title}</Typography>
                  <Typography color='text.secondary' sx={{ fontSize: 14.5, mt: 0.5 }}>
                    {s.text}
                  </Typography>
                </SoftCard>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box sx={{ mt: 10 }}>
        <Reveal>
          <SectionTitle emoji='💡'>Советы для лёгкой адаптации</SectionTitle>
        </Reveal>
        <Grid container spacing={2}>
          {admission.tips.map((tip, i) => (
            <Grid item xs={12} sm={6} key={tip}>
              <Reveal delay={i * 0.08}>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', p: 2.5, borderRadius: '22px', bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider' }}>
                  <Box sx={{ fontSize: 28 }}>{['🌅', '😊', '🧸', '👋'][i % 4]}</Box>
                  <Typography sx={{ fontWeight: 600, fontSize: 16 }}>{tip}</Typography>
                </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box sx={{ mt: 6, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Magnetic>
          <Button component={RouterLink} to='/parents/documents' variant='contained' size='large'>
            📝 Какие нужны документы
          </Button>
        </Magnetic>
        <Magnetic>
          <Button component={RouterLink} to='/contacts' variant='outlined' size='large'>
            📍 Записаться на экскурсию
          </Button>
        </Magnetic>
      </Box>
    </PageLayout>
  );
}

const CHECK_KEY = 'required-docs-checked';

export function ParentsDocuments() {
  const { fire } = useConfetti();
  const { unlock } = useAchievements();
  const [checked, setChecked] = useState<boolean[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CHECK_KEY) || '[]');
      return requiredDocuments.map((_, i) => Boolean(saved[i]));
    } catch {
      return requiredDocuments.map(() => false);
    }
  });
  const done = checked.filter(Boolean).length;
  const all = done === requiredDocuments.length;
  const wasAll = useRef(all);
  const pointer = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  useEffect(() => {
    try {
      localStorage.setItem(CHECK_KEY, JSON.stringify(checked));
    } catch {
      /* приватный режим */
    }
    if (all && !wasAll.current) {
      fire(window.innerWidth / 2, window.innerHeight / 3, 120);
      unlock('Документы собраны! 📚', 'Теперь можно смело приходить к нам');
    }
    wasAll.current = all;
  }, [checked, all, fire, unlock]);

  return (
    <PageLayout title='Необходимые документы' emoji='📝' subtitle='Отмечайте собранные документы — список запомнится в этом браузере' floaters={['📄', '✏️', '📎', '🖇️']} maxWidth='md'>
      <SoftCard padding={3} sx={{ borderRadius: '26px', mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 1 }}>
          <Typography sx={{ fontWeight: 800 }}>{all ? '🎉 Всё готово!' : 'Собрано документов'}</Typography>
          <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: 24, color: 'primary.main' }}>
            {done} / {requiredDocuments.length}
          </Typography>
        </Box>
        <LinearProgress
          variant='determinate'
          value={(done / requiredDocuments.length) * 100}
          sx={{ height: 14, borderRadius: '30px', '& .MuiLinearProgress-bar': { borderRadius: '30px', background: all ? 'linear-gradient(90deg,#FFD166,#FF9F7D,#F78FB3)' : BRAND_GRADIENT } }}
        />
      </SoftCard>
      <Stagger>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {requiredDocuments.map((d, i) => (
            <motion.div
              key={d.title}
              variants={{ hidden: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0 } }}
              whileTap={{ scale: 0.97 }}
              animate={checked[i] ? { scale: [1, 1.03, 1] } : undefined}
            >
              <Box
                component='label'
                onPointerDown={(e) => {
                  pointer.current = { x: e.clientX, y: e.clientY };
                }}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2,
                  borderRadius: '22px',
                  cursor: 'pointer',
                  bgcolor: checked[i] ? 'rgba(82,183,136,0.12)' : 'background.paper',
                  border: '2px solid',
                  borderColor: checked[i] ? 'success.main' : 'divider',
                  transition: 'all 0.25s ease',
                }}
              >
                <Checkbox
                  checked={checked[i]}
                  onChange={() => {
                    if (!checked[i]) fire(pointer.current.x, pointer.current.y, 18);
                    setChecked((c) => c.map((v, j) => (j === i ? !v : v)));
                  }}
                  color='success'
                  sx={{ '& .MuiSvgIcon-root': { fontSize: 30 } }}
                />
                <Box sx={{ fontSize: 30 }}>{d.emoji}</Box>
                <Typography sx={{ fontWeight: 700, fontSize: 17, textDecoration: checked[i] ? 'line-through' : 'none', opacity: checked[i] ? 0.6 : 1 }}>{d.title}</Typography>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Stagger>
      <Typography color='text.secondary' sx={{ mt: 3 }}>
        Точный перечень документов уточняйте в администрации детского сада — мы подскажем, что нужно именно в вашем случае.
      </Typography>
    </PageLayout>
  );
}

const MEALS: { key: MealType; label: string; emoji: string; time: string }[] = [
  { key: 'breakfast', label: 'Завтрак', emoji: '🥣', time: '08:40' },
  { key: 'lunch', label: 'Обед', emoji: '🍲', time: '12:10' },
  { key: 'snack', label: 'Полдник', emoji: '🥛', time: '15:20' },
  { key: 'dinner', label: 'Ужин', emoji: '🍽️', time: '16:40' },
];

const DAYS: { key: Weekday; label: string }[] = [
  { key: 'monday', label: 'Пн' },
  { key: 'tuesday', label: 'Вт' },
  { key: 'wednesday', label: 'Ср' },
  { key: 'thursday', label: 'Чт' },
  { key: 'friday', label: 'Пт' },
];

const DISH_EMOJI: Record<string, string> = {
  soup: '🍜',
  main: '🍛',
  porridge: '🥣',
  salad: '🥗',
  drink: '🧃',
  baking: '🍞',
  garnish: '🥔',
  fruit: '🍎',
};

// «Каша молочная (156г)» → «Каша молочная»: граммы показываем отдельно
const cleanName = (name: string) => name.replace(/\s*\(\d+\s*г\)\s*$/i, '').trim();

function MealsGrid({ meals }: { meals: Meals }) {
  const theme = useTheme();
  const totalKcal = MEALS.reduce((sum, m) => sum + meals[m.key].reduce((s, d) => s + (d.calories || 0), 0), 0);

  return (
    <>
      <Grid container spacing={2.5}>
        {MEALS.map((m, mi) => (
          <Grid item xs={12} sm={6} md={3} key={m.key}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: mi * 0.08, type: 'spring', stiffness: 200, damping: 20 }} style={{ height: '100%' }}>
              <SoftCard padding={2.5} sx={{ borderRadius: '26px' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                  <motion.div whileHover={{ rotate: [0, -20, 20, 0], scale: 1.3 }} style={{ fontSize: 38 }}>
                    {m.emoji}
                  </motion.div>
                  <Box>
                    <Typography sx={{ fontWeight: 800, fontSize: 19 }}>{m.label}</Typography>
                    <Typography variant='caption' color='text.secondary' sx={{ fontWeight: 700 }}>
                      {m.time}
                    </Typography>
                  </Box>
                </Box>
                {meals[m.key].length === 0 ? (
                  <Typography color='text.secondary'>—</Typography>
                ) : (
                  meals[m.key].map((d, di) => (
                    <motion.div key={d.id + di} whileHover={{ x: 6 }}>
                      <Box sx={{ display: 'flex', gap: 1.25, py: 1, borderBottom: '1px dashed', borderColor: 'divider', alignItems: 'flex-start' }}>
                        <Box sx={{ fontSize: 20 }}>{DISH_EMOJI[d.subcategory || ''] || '🍴'}</Box>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography sx={{ fontWeight: 700, fontSize: 14.5, lineHeight: 1.3 }}>{cleanName(d.name)}</Typography>
                          <Typography variant='caption' color='text.secondary'>
                            {[d.yield ? `${d.yield} г` : null, d.calories ? `${d.calories} ккал` : null].filter(Boolean).join(' · ')}
                          </Typography>
                        </Box>
                      </Box>
                    </motion.div>
                  ))
                )}
              </SoftCard>
            </motion.div>
          </Grid>
        ))}
      </Grid>
      {totalKcal > 0 && (
        <Box sx={{ mt: 3, p: 2.5, borderRadius: '22px', display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,209,102,0.1)' : '#FFF8E1' }}>
          <Box sx={{ fontSize: 34 }}>⚡</Box>
          <Typography sx={{ fontWeight: 700 }}>
            Энергетическая ценность за день:{' '}
            <Box component='span' sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: 22, color: '#F4A261' }}>
              <Counter value={totalKcal} duration={1.2} /> ккал
            </Box>
          </Typography>
        </Box>
      )}
    </>
  );
}

export function ParentsNutrition() {
  const today = todayInKindergarten();
  const daily = usePublic(() => publicApi.menu(today), [today]);
  const weekly = usePublic(publicApi.weeklyMenu);
  const { weekday } = useNow();
  const todayKey = weekday >= 1 && weekday <= 5 ? DAYS[weekday - 1].key : 'monday';
  const [day, setDay] = useState<Weekday | 'today'>('today');

  const hasToday = !!daily.data?.meals && MEALS.some((m) => daily.data!.meals![m.key].length > 0);
  const tab = day === 'today' ? (hasToday ? 'today' : todayKey) : day;
  const meals: Meals | null = tab === 'today' ? daily.data?.meals ?? null : weekly.data?.days[tab as Weekday] ?? null;
  const loading = daily.loading || weekly.loading;

  return (
    <PageLayout title='Питание' emoji='🍲' subtitle={nutrition.intro} floaters={['🍎', '🥕', '🥛', '🍌', '🥦']}>
      <Stagger>
        <Grid container spacing={3} sx={{ mb: 8 }}>
          {nutrition.principles.map((p) => (
            <Grid item xs={12} sm={6} md={3} key={p.title}>
              <EmojiCard emoji={p.emoji} title={p.title} text={p.text} />
            </Grid>
          ))}
        </Grid>
      </Stagger>

      <Reveal>
        <SectionTitle emoji='📋'>Меню</SectionTitle>
      </Reveal>
      {loading && <Loading label='Заглядываем на кухню…' />}
      {!loading && daily.error && weekly.error && <ApiError />}
      {!loading && !(daily.error && weekly.error) && (
        <>
          <Tabs value={tab} onChange={(_, v) => setDay(v)} variant='scrollable' scrollButtons='auto' sx={{ mb: 3 }}>
            {hasToday && <Tab value='today' label='🍽️ Сегодня' />}
            {weekly.data &&
              DAYS.map((d) => (
                <Tab key={d.key} value={d.key} label={d.key === todayKey && !hasToday && weekday >= 1 && weekday <= 5 ? `${d.label} · сегодня` : d.label} />
              ))}
          </Tabs>
          {weekly.data && tab !== 'today' && (
            <Chip label={`Цикличное меню: ${weekly.data.name}`} sx={{ mb: 3, fontWeight: 700 }} />
          )}
          <AnimatePresence mode='wait'>
            <motion.div key={tab} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.2 }}>
              {meals ? <MealsGrid meals={meals} /> : <Empty emoji='👩‍🍳' text='Меню скоро появится' />}
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </PageLayout>
  );
}

export function ParentsFaq() {
  const [open, setOpen] = useState<number | null>(0);
  const [query, setQuery] = useState('');
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faq.map((f, i) => ({ ...f, i })).filter((f) => !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [query]);

  return (
    <PageLayout title='Частые вопросы' emoji='❓' subtitle='Собрали ответы на то, что родители спрашивают чаще всего' floaters={['🤔', '💬', '💡', '❔']} maxWidth='md'>
      <TextField
        fullWidth
        placeholder='Найти ответ…'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        size='medium'
        sx={{ mb: 3, '& .MuiOutlinedInput-root': { borderRadius: 999, fontSize: 17 } }}
        InputProps={{ startAdornment: <InputAdornment position='start'><SearchIcon /></InputAdornment> }}
      />
      {list.length === 0 && <Empty emoji='🔍' text='Ничего не нашлось — позвоните нам, ответим!' />}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <AnimatePresence initial={false}>
          {list.map((f) => {
            const isOpen = open === f.i;
            return (
              <motion.div key={f.q} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}>
                <Box sx={{ borderRadius: '22px', bgcolor: 'background.paper', border: '2px solid', borderColor: isOpen ? 'primary.main' : 'divider', overflow: 'hidden', transition: 'border-color 0.25s' }}>
                  <Box
                    component='button'
                    type='button'
                    onClick={() => setOpen(isOpen ? null : f.i)}
                    aria-expanded={isOpen}
                    sx={{ all: 'unset', boxSizing: 'border-box', width: '100%', display: 'flex', alignItems: 'center', gap: 2, p: 2.5, cursor: 'pointer', '&:focus-visible': { outline: '3px solid', outlineColor: 'primary.main' } }}
                  >
                    <Typography sx={{ flex: 1, fontWeight: 800, fontSize: 17, color: 'text.primary' }}>{f.q}</Typography>
                    <motion.div animate={{ rotate: isOpen ? 135 : 0, scale: isOpen ? 1.1 : 1 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }}>
                      <Box sx={{ width: 36, height: 36, borderRadius: '50%', background: isOpen ? BRAND_GRADIENT : 'transparent', border: isOpen ? 0 : '2px solid', borderColor: 'divider', color: isOpen ? 'white' : 'text.primary', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <AddIcon />
                      </Box>
                    </motion.div>
                  </Box>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
                        <Typography color='text.secondary' sx={{ px: 2.5, pb: 2.5, fontSize: 16, lineHeight: 1.7 }}>
                          {f.a}
                        </Typography>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Box>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </Box>
      <Box sx={{ mt: 5, textAlign: 'center' }}>
        <Typography sx={{ fontWeight: 800, mb: 2 }}>Не нашли ответ?</Typography>
        <Magnetic>
          <Button component={RouterLink} to='/contacts' variant='contained' size='large'>
            💬 Спросить нас
          </Button>
        </Magnetic>
      </Box>
    </PageLayout>
  );
}
