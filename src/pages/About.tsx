import { useMemo, useState } from 'react';
import { Box, Chip, Grid, LinearProgress, Typography } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import PageLayout, { SectionTitle } from '../components/PageLayout';
import { ApiError, EmojiCard, Empty, Loading, PersonAvatar, pickByName } from '../components/common';
import { Counter, Floaty, Reveal, Stagger, staggerChild, TiltCard } from '../components/fun/motion';
import { SoftCard } from '../shared/components/ui';
import { BRAND_GRADIENT } from '../shared/theme';
import { about, leader, roleEmoji, roleLabels } from '../content/site';
import { publicApi, PublicStaff, usePublic } from '../shared/api/public';
import { useSiteInfo } from '../app/SiteInfo';

export function AboutGeneral() {
  const info = useSiteInfo();
  return (
    <PageLayout title='Общая информация' emoji='🌈' subtitle={about.intro} floaters={['🏫', '🎈', '⭐', '🧸', '☁️']}>
      <Grid container spacing={4} alignItems='stretch'>
        <Grid item xs={12} md={7}>
          <Reveal>
            <SectionTitle emoji='📖'>Наша история</SectionTitle>
            {about.history.map((p) => (
              <Typography key={p} sx={{ fontSize: 17, mb: 2, lineHeight: 1.7 }}>
                {p}
              </Typography>
            ))}
          </Reveal>
        </Grid>
        <Grid item xs={12} md={5}>
          <Reveal delay={0.1}>
            <TiltCard>
              <Box sx={{ p: 4, borderRadius: '26px', background: BRAND_GRADIENT, color: 'white', position: 'relative', overflow: 'hidden' }}>
                <Floaty style={{ position: 'absolute', right: 18, top: 12, fontSize: 48, opacity: 0.5 }}>🎯</Floaty>
                <Typography sx={{ fontWeight: 800, fontSize: 13, letterSpacing: 1, textTransform: 'uppercase', opacity: 0.85 }}>Наша миссия</Typography>
                <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: 21, lineHeight: 1.4, mt: 1.5 }}>
                  {about.mission}
                </Typography>
              </Box>
            </TiltCard>
          </Reveal>
        </Grid>
      </Grid>

      <Reveal>
        <Grid container spacing={2} sx={{ mt: 4 }}>
          {[
            { label: 'Название', value: `Детский сад «${info.name}»`, emoji: '🏷️' },
            { label: 'Адрес', value: info.address, emoji: '📍' },
            { label: 'Руководитель', value: info.director, emoji: '👑' },
            { label: 'Режим работы', value: `Пн–Пт, ${info.workingHours.start} – ${info.workingHours.end}`, emoji: '⏰' },
          ].map((row) => (
            <Grid item xs={12} sm={6} md={3} key={row.label}>
              <SoftCard padding={2.5} hoverable sx={{ borderRadius: '22px' }}>
                <Box sx={{ fontSize: 30 }}>{row.emoji}</Box>
                <Typography color='text.secondary' sx={{ fontWeight: 700, fontSize: 13, mt: 1 }}>
                  {row.label}
                </Typography>
                <Typography sx={{ fontWeight: 800 }}>{row.value}</Typography>
              </SoftCard>
            </Grid>
          ))}
        </Grid>
      </Reveal>

      <Box sx={{ mt: 8 }}>
        <Reveal>
          <SectionTitle emoji='💛'>Наши ценности</SectionTitle>
        </Reveal>
        <Stagger>
          <Grid container spacing={3}>
            {about.values.map((v) => (
              <Grid item xs={12} sm={6} md={3} key={v.title}>
                <EmojiCard emoji={v.emoji} title={v.title} text={v.text} />
              </Grid>
            ))}
          </Grid>
        </Stagger>
      </Box>
    </PageLayout>
  );
}

export function AboutLeader() {
  const info = useSiteInfo();
  return (
    <PageLayout title='Руководитель' emoji='👑' subtitle='Приветственное слово и часы приёма' floaters={['🌷', '✨', '📚', '💐']}>
      <Grid container spacing={5}>
        <Grid item xs={12} md={4}>
          <Reveal>
            <TiltCard>
              <SoftCard padding={4} sx={{ borderRadius: '26px', textAlign: 'center' }}>
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.3 }}
                  style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}
                >
                  <PersonAvatar name={info.director} size={150} />
                  <motion.span
                    animate={{ rotate: [0, -10, 10, 0], y: [0, -4, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    style={{ position: 'absolute', top: -18, fontSize: 40 }}
                  >
                    👑
                  </motion.span>
                </motion.div>
                <Typography variant='h5' sx={{ fontWeight: 800, mt: 2.5 }}>
                  {info.director}
                </Typography>
                <Typography color='text.secondary' sx={{ fontWeight: 700 }}>
                  {leader.position}
                </Typography>
                <Box sx={{ mt: 3, textAlign: 'left' }}>
                  <Typography sx={{ fontWeight: 800, mb: 1 }}>🗓️ Часы приёма</Typography>
                  {leader.receptionHours.map((r) => (
                    <Box key={r.day} sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: '1px dashed', borderColor: 'divider' }}>
                      <Typography sx={{ fontWeight: 600 }}>{r.day}</Typography>
                      <Typography sx={{ fontWeight: 800, color: 'primary.main' }}>{r.time}</Typography>
                    </Box>
                  ))}
                </Box>
              </SoftCard>
            </TiltCard>
          </Reveal>
        </Grid>
        <Grid item xs={12} md={8}>
          <Reveal delay={0.1}>
            <Box sx={{ position: 'relative', pl: { xs: 0, md: 4 } }}>
              <Typography sx={{ fontFamily: 'Georgia, serif', fontSize: 140, lineHeight: 0.6, color: 'primary.main', opacity: 0.25, position: 'absolute', left: { xs: -10, md: 0 }, top: 10 }}>
                “
              </Typography>
              {leader.greeting.map((p, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 * i }}>
                  <Typography sx={{ fontSize: i === 0 ? 24 : 18, fontWeight: i === 0 ? 800 : 500, lineHeight: 1.7, mb: 2.5, fontFamily: i === 0 ? '"Sora", sans-serif' : undefined }}>
                    {p}
                  </Typography>
                </motion.div>
              ))}
              <Typography sx={{ fontWeight: 800, fontStyle: 'italic', color: 'primary.main', fontSize: 18 }}>— {info.director}</Typography>
            </Box>
          </Reveal>
        </Grid>
      </Grid>
    </PageLayout>
  );
}

function StaffCard({ person }: { person: PublicStaff }) {
  const [flipped, setFlipped] = useState(false);
  const emoji = roleEmoji[person.role] || '🌟';
  return (
    <motion.div variants={staggerChild} layout style={{ height: '100%' }}>
      <Box sx={{ perspective: 1000, height: 300, cursor: 'pointer' }} onClick={() => setFlipped((f) => !f)} onMouseLeave={() => setFlipped(false)}>
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 160, damping: 18 }}
          style={{ position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d' }}
        >
          {/* лицевая сторона */}
          <Box sx={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden' }}>
            <SoftCard padding={3} sx={{ borderRadius: '26px', textAlign: 'center' }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
                <PersonAvatar name={person.fullName} photo={person.photo} size={110} />
                <Box sx={{ position: 'absolute', bottom: -6, left: '50%', ml: 3, fontSize: 30, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))' }}>{emoji}</Box>
              </Box>
              <Typography sx={{ fontWeight: 800, fontSize: 18, mt: 2, lineHeight: 1.25 }}>{person.fullName}</Typography>
              <Typography color='primary' sx={{ fontWeight: 700, mt: 0.5 }}>
                {roleLabels[person.role] || 'Педагог'}
              </Typography>
              <Typography variant='caption' color='text.secondary' sx={{ display: 'block', mt: 1.5, fontWeight: 700 }}>
                нажмите, чтобы перевернуть ↻
              </Typography>
            </SoftCard>
          </Box>
          {/* обратная сторона */}
          <Box sx={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
            <Box sx={{ height: '100%', borderRadius: '26px', background: BRAND_GRADIENT, color: 'white', p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
              <Box sx={{ fontSize: 56 }}>{emoji}</Box>
              <Typography sx={{ fontWeight: 800, fontSize: 18, mt: 1 }}>{roleLabels[person.role] || 'Педагог'}</Typography>
              {person.groups.length > 0 ? (
                <>
                  <Typography sx={{ opacity: 0.85, mt: 2, fontWeight: 700 }}>Группы:</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, justifyContent: 'center', mt: 1 }}>
                    {person.groups.map((g) => (
                      <Chip key={g} label={g} size='small' sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: 'white', fontWeight: 800 }} />
                    ))}
                  </Box>
                </>
              ) : (
                <Typography sx={{ opacity: 0.9, mt: 2 }}>Работает со всеми группами детского сада</Typography>
              )}
            </Box>
          </Box>
        </motion.div>
      </Box>
    </motion.div>
  );
}

export function AboutStaff() {
  const { data, loading, error } = usePublic(publicApi.staff);
  const [role, setRole] = useState<string>('all');

  const roles = useMemo(() => Array.from(new Set((data || []).map((p) => p.role))), [data]);
  const list = (data || []).filter((p) => role === 'all' || p.role === role);

  return (
    <PageLayout title='Педагогический состав' emoji='🍎' subtitle='Люди, которые каждый день дарят детям заботу и знания' floaters={['📚', '🎨', '🎵', '⚽', '✏️']}>
      {loading && <Loading label='Зовём педагогов…' />}
      {error && <ApiError />}
      {data && (
        <>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
            {[{ key: 'all', label: `Все · ${data.length}` }, ...roles.map((r) => ({ key: r, label: `${roleEmoji[r] || ''} ${roleLabels[r] || r}` }))].map((f) => (
              <Chip
                key={f.key}
                label={f.label}
                onClick={() => setRole(f.key)}
                color={role === f.key ? 'primary' : 'default'}
                sx={{ fontWeight: 800, px: 1, height: 38, borderRadius: 999, transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.06)' } }}
              />
            ))}
          </Box>
          {list.length === 0 ? (
            <Empty text='Скоро здесь появятся наши педагоги' />
          ) : (
            <Stagger key={role}>
              <Grid container spacing={3}>
                <AnimatePresence>
                  {list.map((p) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
                      <StaffCard person={p} />
                    </Grid>
                  ))}
                </AnimatePresence>
              </Grid>
            </Stagger>
          )}
        </>
      )}
    </PageLayout>
  );
}

// «БУКВАРИКИ» → «Букварики», «Подготовка к школе» остаётся как есть
const prettyName = (name: string) => (name === name.toUpperCase() ? name.charAt(0) + name.slice(1).toLowerCase() : name);

const GROUP_EMOJI = ['🐣', '🌟', '💧', '☀️', '🦋', '🐝', '🌈', '🍀', '🐞', '🎈', '🦊', '🐢'];
const GROUP_COLORS = ['#FFE3D6', '#DDF3E4', '#DCEBFF', '#FFF1C9', '#F3E4FF', '#FFDDE9'];

export function AboutGroups() {
  const { data, loading, error } = usePublic(publicApi.groups);

  return (
    <PageLayout title='Группы' emoji='🧸' subtitle='Каждая группа — маленькая дружная семья' floaters={['🐣', '🦋', '🌟', '🐝', '🍀']}>
      {loading && <Loading label='Собираем группы…' />}
      {error && <ApiError />}
      {data && data.length === 0 && <Empty text='Информация о группах скоро появится' />}
      {data && data.length > 0 && (
        <Stagger>
          <Grid container spacing={3}>
            {data.map((g, i) => {
              const fill = g.capacity ? Math.min(100, (g.childrenCount / g.capacity) * 100) : null;
              const freePlaces = g.capacity ? Math.max(0, g.capacity - g.childrenCount) : null;
              return (
                <Grid item xs={12} sm={6} md={4} key={g.id}>
                  <motion.div variants={staggerChild} style={{ height: '100%' }}>
                    <TiltCard>
                      <SoftCard padding={0} sx={{ borderRadius: '26px' }}>
                        <Box sx={{ p: 3, bgcolor: (t) => (t.palette.mode === 'dark' ? 'rgba(90,180,172,0.12)' : GROUP_COLORS[i % GROUP_COLORS.length]), display: 'flex', alignItems: 'center', gap: 2 }}>
                          <motion.div
                            whileHover={{ scale: 1.4, rotate: 20 }}
                            animate={{ y: [0, -5, 0] }}
                            transition={{ y: { duration: 2 + (i % 3) * 0.4, repeat: Infinity } }}
                            style={{ fontSize: 52, lineHeight: 1 }}
                          >
                            {pickByName(g.name, GROUP_EMOJI)}
                          </motion.div>
                          <Box sx={{ minWidth: 0 }}>
                            <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: 22, lineHeight: 1.15 }}>
                              {prettyName(g.name)}
                            </Typography>
                            {(g.ageRange || g.ageGroup) && (
                              <Typography sx={{ fontWeight: 700, opacity: 0.7 }}>{g.ageRange || g.ageGroup}</Typography>
                            )}
                          </Box>
                        </Box>
                        <Box sx={{ p: 3 }}>
                          {g.description && <Typography color='text.secondary' sx={{ mb: 2 }}>{g.description}</Typography>}
                          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                            <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: 30, color: 'primary.main' }}>
                              <Counter value={g.childrenCount} />
                            </Typography>
                            <Typography color='text.secondary' sx={{ fontWeight: 700 }}>
                              {g.capacity ? `из ${g.capacity} детей` : 'детей'}
                            </Typography>
                          </Box>
                          {fill != null && (
                            <Box sx={{ mt: 1 }}>
                              <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }} style={{ transformOrigin: 'left' }}>
                                <LinearProgress variant='determinate' value={fill} sx={{ height: 10, borderRadius: '22px', '& .MuiLinearProgress-bar': { borderRadius: '22px', background: BRAND_GRADIENT } }} />
                              </motion.div>
                              <Typography variant='caption' sx={{ fontWeight: 800, color: freePlaces ? 'success.main' : 'text.secondary', display: 'block', mt: 0.75 }}>
                                {freePlaces ? `🟢 Есть свободные места: ${freePlaces}` : 'Группа укомплектована'}
                              </Typography>
                            </Box>
                          )}
                          {(g.teacher || g.assistant) && (
                            <Box sx={{ mt: 2.5, pt: 2, borderTop: '1px dashed', borderColor: 'divider', display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                              {[
                                { p: g.teacher, label: 'Воспитатель' },
                                { p: g.assistant, label: 'Помощник воспитателя' },
                              ]
                                .filter((x) => x.p)
                                .map(({ p, label }) => (
                                  <Box key={label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <PersonAvatar name={p!.fullName} photo={p!.photo} size={42} />
                                    <Box>
                                      <Typography sx={{ fontWeight: 800, fontSize: 14.5, lineHeight: 1.2 }}>{p!.fullName}</Typography>
                                      <Typography variant='caption' color='text.secondary' sx={{ fontWeight: 700 }}>
                                        {label}
                                      </Typography>
                                    </Box>
                                  </Box>
                                ))}
                            </Box>
                          )}
                        </Box>
                      </SoftCard>
                    </TiltCard>
                  </motion.div>
                </Grid>
              );
            })}
          </Grid>
        </Stagger>
      )}
    </PageLayout>
  );
}
