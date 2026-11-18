import { Link as RouterLink, Navigate, useParams } from 'react-router-dom';
import { Box, Button, Chip, Grid, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import PageLayout, { SectionTitle } from '../components/PageLayout';
import { Floaty, Reveal, Stagger, staggerChild, TiltCard } from '../components/fun/motion';
import { SoftCard } from '../shared/components/ui';
import { news } from '../content/site';
import { publicApi, usePublic } from '../shared/api/public';
import { dateKeyInKindergarten, formatDate, todayInKindergarten } from '../shared/utils/time';
import { galleryGradient } from '../shared/utils/gradients';

const EVENT_EMOJI: Record<string, string> = { holiday: '🎉', dayoff: '🛋️', event: '📌', other: '🗓️' };

/** Ближайшие события из календаря детского сада (бэкенд) */
function UpcomingEvents() {
  const { data } = usePublic(publicApi.events);
  const today = todayInKindergarten();
  const upcoming = (data || [])
    .filter((e) => dateKeyInKindergarten(e.date) >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 9);
  if (!upcoming.length) return null;

  return (
    <Box sx={{ mb: 8 }}>
      <Reveal>
        <SectionTitle emoji='📅'>Скоро в саду</SectionTitle>
      </Reveal>
      <Stagger>
        <Grid container spacing={2}>
          {upcoming.map((e) => {
            const d = new Date(e.date);
            return (
              <Grid item xs={12} sm={6} md={4} key={e.id}>
                <motion.div variants={staggerChild} whileHover={{ y: -6 }}>
                  <SoftCard padding={2.5} sx={{ borderRadius: '22px' }}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <Box sx={{ width: 64, flexShrink: 0, textAlign: 'center', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 6px 16px rgba(31,41,55,0.1)' }}>
                        <Box sx={{ bgcolor: '#FF9F7D', color: 'white', fontSize: 12, fontWeight: 800, py: 0.5, textTransform: 'uppercase' }}>
                          {d.toLocaleDateString('ru-RU', { month: 'short', timeZone: 'Asia/Almaty' })}
                        </Box>
                        <Box sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: 26, py: 0.5, bgcolor: 'background.paper' }}>
                          {d.toLocaleDateString('ru-RU', { day: 'numeric', timeZone: 'Asia/Almaty' })}
                        </Box>
                      </Box>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography sx={{ fontWeight: 800, lineHeight: 1.25 }}>
                          {EVENT_EMOJI[e.type] || '📌'} {e.title}
                        </Typography>
                        {e.description && (
                          <Typography color='text.secondary' sx={{ fontSize: 14 }}>
                            {e.description}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  </SoftCard>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>
      </Stagger>
    </Box>
  );
}

export function NewsList() {
  const sorted = [...news].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <PageLayout title='Новости' emoji='📰' subtitle='Праздники, события и маленькие победы наших ребят' floaters={['🎈', '🎊', '📣', '⭐']}>
      <UpcomingEvents />
      <Reveal>
        <SectionTitle emoji='✨'>Последние новости</SectionTitle>
      </Reveal>
      <Stagger>
        <Grid container spacing={3}>
          {sorted.map((n, i) => (
            <Grid item xs={12} md={i === 0 ? 12 : 6} key={n.id}>
              <motion.div variants={staggerChild} style={{ height: '100%' }}>
                <TiltCard max={i === 0 ? 4 : 8}>
                  <Box component={RouterLink} to={`/news/${n.id}`} sx={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
                    <SoftCard padding={0} sx={{ borderRadius: '26px' }}>
                      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: i === 0 ? 'row' : 'column' }, height: '100%' }}>
                        <Box
                          sx={{
                            minHeight: i === 0 ? 260 : 170,
                            flex: i === 0 ? '0 0 45%' : undefined,
                            background: galleryGradient(i),
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: i === 0 ? 110 : 76,
                          }}
                        >
                          <Floaty delay={i * 0.3}>{n.emoji}</Floaty>
                        </Box>
                        <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mb: 1 }}>
                            <Chip label={n.tag} size='small' color='primary' sx={{ fontWeight: 800 }} />
                            <Typography variant='caption' color='text.secondary' sx={{ fontWeight: 700 }}>
                              {formatDate(n.date)}
                            </Typography>
                          </Box>
                          <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: i === 0 ? 30 : 22, lineHeight: 1.2 }}>{n.title}</Typography>
                          <Typography color='text.secondary' sx={{ mt: 1, fontSize: 16 }}>
                            {n.excerpt}
                          </Typography>
                          <Typography color='primary' sx={{ fontWeight: 800, mt: 2 }}>
                            Читать →
                          </Typography>
                        </Box>
                      </Box>
                    </SoftCard>
                  </Box>
                </TiltCard>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Stagger>
    </PageLayout>
  );
}

export function NewsArticle() {
  const { id } = useParams();
  const index = news.findIndex((n) => n.id === id);
  if (index < 0) return <Navigate to='/news' replace />;
  const item = news[index];
  const others = news.filter((n) => n.id !== id).slice(0, 2);

  return (
    <PageLayout title={item.title} emoji={item.emoji} subtitle={`${formatDate(item.date)} · ${item.tag}`} floaters={[item.emoji, '✨', '🎈']} maxWidth='md'>
      <Reveal>
        <Box sx={{ height: { xs: 200, md: 320 }, borderRadius: '30px', background: galleryGradient(index), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: { xs: 100, md: 150 }, mb: 4 }}>
          <Floaty>{item.emoji}</Floaty>
        </Box>
      </Reveal>
      {item.body.map((p, i) => (
        <Reveal key={i} delay={i * 0.05}>
          <Typography sx={{ fontSize: 18, lineHeight: 1.8, mb: 2.5 }}>{p}</Typography>
        </Reveal>
      ))}
      <Button component={RouterLink} to='/news' sx={{ mt: 2 }}>
        ← Все новости
      </Button>
      {others.length > 0 && (
        <Box sx={{ mt: 6 }}>
          <SectionTitle emoji='👀'>Ещё почитать</SectionTitle>
          <Grid container spacing={2}>
            {others.map((n) => (
              <Grid item xs={12} sm={6} key={n.id}>
                <Box component={RouterLink} to={`/news/${n.id}`} sx={{ textDecoration: 'none', color: 'inherit' }}>
                  <SoftCard padding={2.5} hoverable sx={{ borderRadius: '22px' }}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <Box sx={{ fontSize: 44 }}>{n.emoji}</Box>
                      <Box>
                        <Typography sx={{ fontWeight: 800 }}>{n.title}</Typography>
                        <Typography variant='caption' color='text.secondary'>
                          {formatDate(n.date)}
                        </Typography>
                      </Box>
                    </Box>
                  </SoftCard>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </PageLayout>
  );
}
