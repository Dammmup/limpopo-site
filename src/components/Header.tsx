import { useEffect, useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import {
  AppBar,
  Box,
  Collapse,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  ExpandMore as ExpandMoreIcon,
} from '@mui/icons-material';
import { AnimatePresence, motion } from 'framer-motion';
import { navigation, NavSection } from '../content/nav';
import { useColorMode } from '../app/ColorModeContext';
import { useSiteInfo } from '../app/SiteInfo';
import { BRAND_GRADIENT, BRAND_GRADIENT_DARK, brand } from '../shared/theme';
import Logo from './Logo';

const isActive = (section: NavSection, pathname: string) =>
  section.to === '/'
    ? pathname === '/'
    : pathname === section.to || pathname.startsWith(`${section.to}/`) || !!section.children?.some((c) => c.to === pathname);

function DesktopItem({ section, pathname }: { section: NavSection; pathname: string }) {
  const [open, setOpen] = useState(false);
  const active = isActive(section, pathname);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <Box sx={{ position: 'relative' }} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <Box
        component={RouterLink}
        to={section.to}
        onFocus={() => setOpen(true)}
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: 0.25,
          px: 1.4,
          py: 0.9,
          borderRadius: '14px',
          color: 'white',
          textDecoration: 'none',
          fontWeight: 700,
          fontSize: 14.5,
          whiteSpace: 'nowrap',
          transition: 'background-color 0.2s ease',
          '&:hover': { bgcolor: 'rgba(255,255,255,0.14)' },
        }}
      >
        {active && (
          <motion.span
            layoutId='nav-pill'
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            style={{ position: 'absolute', inset: 0, borderRadius: 12, background: 'rgba(255,255,255,0.24)' }}
          />
        )}
        <span style={{ position: 'relative' }}>{section.label}</span>
        {section.children && (
          <ExpandMoreIcon
            sx={{ position: 'relative', fontSize: 18, transition: 'transform 0.25s ease', transform: open ? 'rotate(180deg)' : 'none' }}
          />
        )}
      </Box>

      <AnimatePresence>
        {open && section.children && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            style={{ position: 'absolute', top: '100%', left: 0, paddingTop: 10, zIndex: 10, transformOrigin: 'top left' }}
          >
            <Box
              sx={{
                minWidth: 280,
                p: 1,
                borderRadius: '18px',
                bgcolor: 'background.paper',
                boxShadow: '0 24px 60px rgba(31,41,55,0.2)',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              {section.children.map((child, i) => (
                <motion.div
                  key={child.to}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Box
                    component={RouterLink}
                    to={child.to}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      px: 1.5,
                      py: 1.1,
                      borderRadius: '14px',
                      textDecoration: 'none',
                      color: 'text.primary',
                      fontWeight: 700,
                      fontSize: 14.5,
                      bgcolor: pathname === child.to ? (t) => (t.palette.mode === 'dark' ? 'rgba(90,180,172,0.2)' : brand.teal50) : 'transparent',
                      transition: 'background-color 0.2s ease, transform 0.2s ease',
                      '&:hover': {
                        bgcolor: (t) => (t.palette.mode === 'dark' ? 'rgba(90,180,172,0.2)' : brand.teal50),
                        transform: 'translateX(4px)',
                      },
                      '&:hover .nav-emoji': { transform: 'scale(1.3) rotate(-10deg)' },
                    }}
                  >
                    <Box component='span' className='nav-emoji' sx={{ fontSize: 20, transition: 'transform 0.25s ease' }}>
                      {child.emoji}
                    </Box>
                    {child.label}
                  </Box>
                </motion.div>
              ))}
            </Box>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}

function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const current = navigation.find((s) => s.children && isActive(s, pathname));
    setExpanded(current?.to || null);
  }, [pathname]);

  return (
    <Drawer anchor='right' open={open} onClose={onClose} PaperProps={{ sx: { width: 'min(340px, 88vw)', borderRadius: '24px 0 0 24px' } }}>
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: BRAND_GRADIENT, color: 'white' }}>
        <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800 }}>Меню</Typography>
        <IconButton onClick={onClose} sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.15)' }} aria-label='Закрыть меню'>
          <CloseIcon />
        </IconButton>
      </Box>
      <List sx={{ px: 1 }}>
        {navigation.map((section, i) => (
          <motion.div key={section.to} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
            {section.children ? (
              <>
                <ListItemButton
                  onClick={() => setExpanded(expanded === section.to ? null : section.to)}
                  sx={{ borderRadius: '14px', mb: 0.5 }}
                >
                  <Box component='span' sx={{ fontSize: 22, mr: 1.5 }}>{section.emoji}</Box>
                  <ListItemText primary={section.label} primaryTypographyProps={{ fontWeight: 800 }} />
                  <ExpandMoreIcon sx={{ transition: 'transform 0.25s', transform: expanded === section.to ? 'rotate(180deg)' : 'none' }} />
                </ListItemButton>
                <Collapse in={expanded === section.to}>
                  {section.children.map((child) => (
                    <ListItemButton
                      key={child.to}
                      component={RouterLink}
                      to={child.to}
                      onClick={onClose}
                      selected={pathname === child.to}
                      sx={{ borderRadius: '14px', pl: 3, mb: 0.25 }}
                    >
                      <Box component='span' sx={{ fontSize: 18, mr: 1.5 }}>{child.emoji}</Box>
                      <ListItemText primary={child.label} primaryTypographyProps={{ fontWeight: 600, fontSize: 15 }} />
                    </ListItemButton>
                  ))}
                </Collapse>
              </>
            ) : (
              <ListItemButton
                component={RouterLink}
                to={section.to}
                onClick={onClose}
                selected={pathname === section.to}
                sx={{ borderRadius: '14px', mb: 0.5 }}
              >
                <Box component='span' sx={{ fontSize: 22, mr: 1.5 }}>{section.emoji}</Box>
                <ListItemText primary={section.label} primaryTypographyProps={{ fontWeight: 800 }} />
              </ListItemButton>
            )}
          </motion.div>
        ))}
      </List>
    </Drawer>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const { mode, toggleColorMode } = useColorMode();
  const { name } = useSiteInfo();
  const isDesktop = useMediaQuery('(min-width:1280px)');
  const [drawer, setDrawer] = useState(false);

  return (
    <>
      <AppBar
        position='sticky'
        elevation={0}
        sx={{
          background: mode === 'dark' ? BRAND_GRADIENT_DARK : BRAND_GRADIENT,
          color: 'white',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <Toolbar sx={{ gap: 2, minHeight: { xs: 64, md: 72 }, maxWidth: 1320, width: '100%', mx: 'auto', px: { xs: 2, md: 3 } }}>
          <Logo name={name} />
          <Box sx={{ flex: 1 }} />
          {isDesktop && (
            <Box component='nav' sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
              {navigation.map((section) => (
                <DesktopItem key={section.to} section={section} pathname={pathname} />
              ))}
            </Box>
          )}
          <IconButton
            color='inherit'
            onClick={toggleColorMode}
            aria-label={mode === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
            sx={{ bgcolor: 'rgba(255,255,255,0.12)', '&:hover': { bgcolor: 'rgba(255,255,255,0.22)', transform: 'rotate(25deg) scale(1.05)' } }}
          >
            <AnimatePresence mode='wait' initial={false}>
              <motion.span
                key={mode}
                initial={{ rotate: -90, scale: 0, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                style={{ display: 'flex' }}
              >
                {mode === 'dark' ? <LightModeIcon sx={{ fontSize: 20 }} /> : <DarkModeIcon sx={{ fontSize: 20 }} />}
              </motion.span>
            </AnimatePresence>
          </IconButton>
          {!isDesktop && (
            <IconButton
              color='inherit'
              onClick={() => setDrawer(true)}
              aria-label='Открыть меню'
              sx={{ bgcolor: 'rgba(255,255,255,0.12)', '&:hover': { bgcolor: 'rgba(255,255,255,0.22)' } }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>
      {!isDesktop && <MobileMenu open={drawer} onClose={() => setDrawer(false)} pathname={pathname} />}
    </>
  );
}
