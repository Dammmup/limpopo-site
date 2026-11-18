import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Grid, Typography, useTheme } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import { navigation } from '../content/nav';
import { instagram, tagline } from '../content/site';
import { Instagram as InstagramIcon } from '@mui/icons-material';
import { phoneHref, useSiteInfo } from '../app/SiteInfo';
import { BRAND_GRADIENT, BRAND_GRADIENT_DARK } from '../shared/theme';
import { Floaty, WaveDivider } from './fun/motion';

/** Кнопка «наверх» — ракета, которая улетает при клике */
function RocketToTop() {
  const [visible, setVisible] = useState(false);
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const launch = () => {
    setLaunching(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => setLaunching(false), 1100);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type='button'
          aria-label='Наверх'
          onClick={launch}
          initial={{ opacity: 0, y: 40, scale: 0.6 }}
          animate={launching ? { y: -window.innerHeight, rotate: 0, opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.6 }}
          whileHover={{ y: -6, rotate: -8 }}
          transition={launching ? { duration: 0.9, ease: 'easeIn' } : { type: 'spring', stiffness: 300, damping: 20 }}
          style={{
            position: 'fixed',
            right: 20,
            bottom: 20,
            zIndex: 1300,
            width: 56,
            height: 56,
            borderRadius: 18,
            border: 0,
            cursor: 'pointer',
            fontSize: 28,
            background: BRAND_GRADIENT,
            boxShadow: '0 12px 30px rgba(90,180,172,0.45)',
          }}
        >
          <span style={{ display: 'inline-block', transform: 'rotate(-45deg)' }}>🚀</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function Footer() {
  const theme = useTheme();
  const info = useSiteInfo();
  const dark = theme.palette.mode === 'dark';
  const footerBg = dark ? '#17302D' : '#3D9A94';

  return (
    <Box component='footer' sx={{ mt: 10, position: 'relative' }}>
      <WaveDivider color={footerBg} />
      <Box sx={{ background: dark ? BRAND_GRADIENT_DARK : `linear-gradient(180deg, ${footerBg} 0%, #2F7A72 100%)`, color: 'white', pt: 4, pb: 4, position: 'relative', overflow: 'hidden' }}>
        <Floaty style={{ position: 'absolute', right: '6%', top: 10, fontSize: 60, opacity: 0.25 }} duration={6}>
          🌈
        </Floaty>
        <Floaty style={{ position: 'absolute', left: '42%', bottom: 20, fontSize: 40, opacity: 0.2 }} duration={5} delay={1}>
          ⭐
        </Floaty>
        <Container maxWidth='lg' sx={{ position: 'relative' }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant='h5' sx={{ fontWeight: 800, mb: 1 }}>
                🌻 {info.name}
              </Typography>
              <Typography sx={{ opacity: 0.85, mb: 2 }}>{tagline}</Typography>
              <Typography sx={{ opacity: 0.9 }}>📍 {info.address}</Typography>
              {info.phone && (
                <Typography component='a' href={`tel:${phoneHref(info.phone)}`} sx={{ display: 'block', opacity: 0.9, textDecoration: 'none', mt: 0.5 }}>
                  📞 {info.phone}
                </Typography>
              )}
              {info.email && (
                <Typography component='a' href={`mailto:${info.email}`} sx={{ display: 'block', opacity: 0.9, textDecoration: 'none', mt: 0.5 }}>
                  ✉️ {info.email}
                </Typography>
              )}
              <Typography sx={{ opacity: 0.9, mt: 0.5 }}>
                ⏰ Пн–Пт, {info.workingHours.start} – {info.workingHours.end}
              </Typography>
              {instagram && (
                <Box
                  component={motion.a}
                  href={`https://instagram.com/${instagram}`}
                  target='_blank'
                  rel='noopener'
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mt: 2, px: 2, py: 1, borderRadius: '14px', color: 'white', textDecoration: 'none', fontWeight: 800, background: 'linear-gradient(45deg, #F58529, #DD2A7B, #8134AF, #515BD4)' }}
                >
                  <InstagramIcon fontSize='small' /> @{instagram}
                </Box>
              )}
            </Grid>
            {navigation
              .filter((s) => s.children)
              .map((section) => (
                <Grid item xs={6} md={2} key={section.to}>
                  <Typography sx={{ fontWeight: 800, mb: 1.5 }}>{section.label}</Typography>
                  {section.children!.map((c) => (
                    <Box
                      key={c.to}
                      component={RouterLink}
                      to={c.to}
                      sx={{
                        display: 'block',
                        color: 'white',
                        opacity: 0.8,
                        textDecoration: 'none',
                        fontSize: 14,
                        mb: 0.9,
                        transition: 'opacity 0.2s, transform 0.2s',
                        '&:hover': { opacity: 1, transform: 'translateX(4px)' },
                      }}
                    >
                      {c.label}
                    </Box>
                  ))}
                </Grid>
              ))}
          </Grid>
          <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.18)', mt: 4, pt: 2.5, display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'space-between', opacity: 0.75, fontSize: 13 }}>
            <span>© {new Date().getFullYear()} Детский сад «{info.name}»</span>
            <span>Сделано с 💛 для детей и родителей</span>
          </Box>
        </Container>
      </Box>
      <RocketToTop />
    </Box>
  );
}
