import React from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Box, Breadcrumbs, Container, Typography, useTheme } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';
import { findSection } from '../content/nav';
import { BRAND_GRADIENT, BRAND_GRADIENT_DARK, brand } from '../shared/theme';
import { BouncyText, Floaty, WaveDivider } from './fun/motion';

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  emoji?: string;
  /** Эмодзи, которые парят в шапке страницы */
  floaters?: string[];
  children: React.ReactNode;
  maxWidth?: 'md' | 'lg' | 'xl';
}

const FLOATER_SPOTS = [
  { left: '6%', top: '22%', size: 44 },
  { left: '82%', top: '16%', size: 52 },
  { left: '70%', top: '62%', size: 36 },
  { left: '18%', top: '68%', size: 32 },
  { left: '92%', top: '58%', size: 30 },
];

function SubNav() {
  const { pathname } = useLocation();
  const section = findSection(pathname);
  const theme = useTheme();
  if (!section?.children) return null;

  return (
    <Box
      component='nav'
      sx={{
        display: 'flex',
        gap: 1,
        overflowX: 'auto',
        pb: 1,
        mb: 4,
        mt: -3,
        position: 'relative',
        zIndex: 2,
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': { display: 'none' },
      }}
    >
      {section.children.map((c) => {
        const active = c.to === pathname;
        return (
          <Box
            key={c.to}
            component={RouterLink}
            to={c.to}
            sx={{
              position: 'relative',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              px: 2,
              py: 1.2,
              borderRadius: 999,
              textDecoration: 'none',
              fontWeight: 800,
              fontSize: 14.5,
              color: active ? 'white' : 'text.primary',
              bgcolor: 'background.paper',
              boxShadow: '0 6px 20px rgba(31,41,55,0.08)',
              border: '1px solid',
              borderColor: 'divider',
              transition: 'color 0.2s, transform 0.2s',
              '&:hover': { transform: 'translateY(-2px)' },
            }}
          >
            {active && (
              <motion.span
                layoutId='subnav-pill'
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 999,
                  background: theme.palette.mode === 'dark' ? BRAND_GRADIENT_DARK : BRAND_GRADIENT,
                }}
              />
            )}
            <span style={{ position: 'relative' }}>{c.emoji}</span>
            <span style={{ position: 'relative' }}>{c.label}</span>
          </Box>
        );
      })}
    </Box>
  );
}

export default function PageLayout({ title, subtitle, emoji, floaters = [], children, maxWidth = 'lg' }: PageLayoutProps) {
  const { pathname } = useLocation();
  const section = findSection(pathname);
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 400], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.2]);

  return (
    <Box>
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          background: dark ? BRAND_GRADIENT_DARK : BRAND_GRADIENT,
          color: 'white',
          pt: { xs: 6, md: 8 },
          pb: { xs: 9, md: 11 },
        }}
      >
        {floaters.slice(0, FLOATER_SPOTS.length).map((f, i) => (
          <Box
            key={i}
            aria-hidden
            sx={{
              position: 'absolute',
              left: FLOATER_SPOTS[i].left,
              top: FLOATER_SPOTS[i].top,
              fontSize: { xs: FLOATER_SPOTS[i].size * 0.6, md: FLOATER_SPOTS[i].size },
              opacity: { xs: 0.25, md: 0.55 },
              zIndex: 0,
            }}
          >
            <Floaty delay={i * 0.6} duration={4 + i}>
              {f}
            </Floaty>
          </Box>
        ))}
        <motion.div style={{ y: heroY, opacity: heroOpacity, position: 'relative', zIndex: 1 }}>
          <Container maxWidth={maxWidth}>
            <Breadcrumbs sx={{ color: 'rgba(255,255,255,0.8)', mb: 2, '& a': { color: 'inherit', textDecoration: 'none' }, '& a:hover': { color: 'white' } }}>
              <RouterLink to='/'>Главная</RouterLink>
              {section && section.to !== pathname && <RouterLink to={section.to}>{section.label}</RouterLink>}
              <Typography sx={{ color: 'white', fontWeight: 700 }}>{title}</Typography>
            </Breadcrumbs>
            <Typography
              component='h1'
              sx={{ fontFamily: '"Sora", "Nunito", sans-serif', fontWeight: 800, fontSize: { xs: 32, sm: 42, md: 52 }, lineHeight: 1.1, letterSpacing: '-0.02em' }}
            >
              {emoji && (
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 12 }}
                  style={{ display: 'inline-block', marginRight: 14 }}
                >
                  {emoji}
                </motion.span>
              )}
              <BouncyText text={title} delay={0.1} />
            </Typography>
            {subtitle && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
                <Typography sx={{ mt: 2, maxWidth: 680, fontSize: { xs: 16, md: 18 }, opacity: 0.92 }}>{subtitle}</Typography>
              </motion.div>
            )}
          </Container>
        </motion.div>
      </Box>
      <WaveDivider color={theme.palette.background.default} />
      <Container maxWidth={maxWidth} sx={{ position: 'relative' }}>
        <SubNav />
        {children}
      </Container>
    </Box>
  );
}

/** Заголовок блока внутри страницы */
export function SectionTitle({ children, emoji, sx }: { children: React.ReactNode; emoji?: string; sx?: object }) {
  return (
    <Typography
      variant='h4'
      component='h2'
      sx={{ fontWeight: 800, letterSpacing: '-0.02em', mb: 3, fontSize: { xs: 26, md: 34 }, display: 'flex', alignItems: 'center', gap: 1.5, ...sx }}
    >
      {emoji && (
        <Box
          component={motion.span}
          whileHover={{ rotate: [0, -15, 15, 0], scale: 1.2 }}
          sx={{
            display: 'inline-flex',
            width: 52,
            height: 52,
            borderRadius: '16px',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: (t) => (t.palette.mode === 'dark' ? 'rgba(90,180,172,0.2)' : brand.teal50),
            fontSize: 28,
            flexShrink: 0,
          }}
        >
          {emoji}
        </Box>
      )}
      {children}
    </Typography>
  );
}
