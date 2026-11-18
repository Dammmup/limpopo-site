import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Grid, Typography } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import PageLayout from '../components/PageLayout';
import { Magnetic, Reveal, Stagger, staggerChild, TiltCard } from '../components/fun/motion';
import { useConfetti } from '../components/fun/Confetti';
import { SoftCard } from '../shared/components/ui';
import { phoneHref, useSiteInfo } from '../app/SiteInfo';
import { useNow } from '../hooks/useNow';
import { useHolidays } from '../hooks/useHolidays';
import { toMinutes } from '../shared/utils/time';
import { instagram } from '../content/site';

function ContactCard({ emoji, label, value, href, copy }: { emoji: string; label: string; value: string; href?: string; copy?: boolean }) {
  const [copied, setCopied] = useState(false);
  const { fire } = useConfetti();

  const onCopy = async (e: React.MouseEvent) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      fire(e.clientX, e.clientY, 20);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* буфер обмена недоступен */
    }
  };

  return (
    <motion.div variants={staggerChild} style={{ height: '100%' }}>
      <TiltCard>
        <SoftCard padding={3} sx={{ borderRadius: '26px' }}>
          <motion.div whileHover={{ scale: 1.3, rotate: -12 }} style={{ fontSize: 40, display: 'inline-block' }}>
            {emoji}
          </motion.div>
          <Typography color='text.secondary' sx={{ fontWeight: 800, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1, mt: 1 }}>
            {label}
          </Typography>
          {href ? (
            <Typography component='a' href={href} sx={{ display: 'block', fontWeight: 800, fontSize: 19, color: 'text.primary', textDecoration: 'none', '&:hover': { color: 'primary.main' }, wordBreak: 'break-word' }}>
              {value}
            </Typography>
          ) : (
            <Typography sx={{ fontWeight: 800, fontSize: 19, wordBreak: 'break-word' }}>{value}</Typography>
          )}
          {copy && (
            <Button size='small' onClick={onCopy} sx={{ mt: 1, px: 0, minWidth: 0 }}>
              <AnimatePresence mode='wait' initial={false}>
                <motion.span key={String(copied)} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }}>
                  {copied ? '✅ Скопировано' : '📋 Скопировать'}
                </motion.span>
              </AnimatePresence>
            </Button>
          )}
        </SoftCard>
      </TiltCard>
    </motion.div>
  );
}

export default function Contacts() {
  const info = useSiteInfo();
  const { minutes, weekday } = useNow();
  const holidays = useHolidays();
  const isOpen = !holidays.today && weekday >= 1 && weekday <= 5 && minutes >= toMinutes(info.workingHours.start) && minutes < toMinutes(info.workingHours.end);
  // Есть координаты — ставим точку; нет — Яндекс ищет по адресу
  const coords = info.coordinates;
  const address = encodeURIComponent(info.address);
  const mapSrc = coords
    ? `https://yandex.ru/map-widget/v1/?ll=${coords.longitude}%2C${coords.latitude}&z=16&pt=${coords.longitude}%2C${coords.latitude}%2Cpm2rdm`
    : `https://yandex.ru/map-widget/v1/?text=${address}&z=16`;
  const routeHref = coords
    ? `https://yandex.kz/maps/?rtext=~${coords.latitude}%2C${coords.longitude}&rtt=auto`
    : `https://yandex.kz/maps/?rtext=~${address}&rtt=auto`;
  const phone = phoneHref(info.phone);

  return (
    <PageLayout title='Контакты' emoji='📍' subtitle='Будем рады видеть вас в гостях!' floaters={['🏫', '📞', '💌', '🗺️']}>
      <Reveal>
        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, px: 2, py: 1, borderRadius: 999, mb: 3, bgcolor: isOpen ? 'rgba(82,183,136,0.14)' : 'rgba(244,162,97,0.16)', fontWeight: 800 }}>
          <motion.span
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ width: 10, height: 10, borderRadius: '50%', background: isOpen ? '#52B788' : '#F4A261', display: 'block' }}
          />
          {isOpen ? 'Сейчас открыто' : holidays.today ? `Сегодня ${holidays.today.type === 'holiday' ? holidays.today.title : 'выходной'} — закрыто` : 'Сейчас закрыто'} · Пн–Пт {info.workingHours.start}–{info.workingHours.end}
        </Box>
      </Reveal>

      <Stagger>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <ContactCard emoji='🏠' label='Адрес' value={info.address} copy />
          </Grid>
          {info.phone && (
            <Grid item xs={12} sm={6} md={3}>
              <ContactCard emoji='📞' label='Телефон' value={info.phone} href={`tel:${phone}`} copy />
            </Grid>
          )}
          {info.email && (
            <Grid item xs={12} sm={6} md={3}>
              <ContactCard emoji='✉️' label='Email' value={info.email} href={`mailto:${info.email}`} copy />
            </Grid>
          )}
          {instagram && (
            <Grid item xs={12} sm={6} md={3}>
              <ContactCard emoji='📸' label='Instagram' value={`@${instagram}`} href={`https://instagram.com/${instagram}`} />
            </Grid>
          )}
          <Grid item xs={12} sm={6} md={3}>
            <ContactCard emoji='⏰' label='Режим работы' value={`Пн–Пт, ${info.workingHours.start} – ${info.workingHours.end}`} />
          </Grid>
        </Grid>
      </Stagger>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, my: 4 }}>
        {info.phone && (
          <Magnetic>
            <Button variant='contained' size='large' href={`tel:${phone}`}>
              📞 Позвонить
            </Button>
          </Magnetic>
        )}
        {info.phone && (
          <Magnetic>
            <Button variant='outlined' size='large' href={`https://wa.me/${phone.replace('+', '')}`} target='_blank' rel='noopener'>
              💬 WhatsApp
            </Button>
          </Magnetic>
        )}
        {instagram && (
          <Magnetic>
            <Button variant='outlined' size='large' href={`https://instagram.com/${instagram}`} target='_blank' rel='noopener'>
              📸 Instagram
            </Button>
          </Magnetic>
        )}
        <Magnetic>
          <Button variant='outlined' size='large' href={routeHref} target='_blank' rel='noopener'>
            🚗 Построить маршрут
          </Button>
        </Magnetic>
        <Magnetic>
          <Button component={RouterLink} to='/parents/faq' size='large'>
            ❓ Частые вопросы
          </Button>
        </Magnetic>
      </Box>

      <Reveal>
        <Box sx={{ position: 'relative', borderRadius: '30px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(31,41,55,0.15)', height: { xs: 360, md: 480 } }}>
          <Box component='iframe' src={mapSrc} title='Карта: как нас найти' loading='lazy' sx={{ border: 0, width: '100%', height: '100%', display: 'block' }} allowFullScreen />
          <motion.div
            initial={{ y: -80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 0.4 }}
            style={{ position: 'absolute', top: 16, left: 16, pointerEvents: 'none' }}
          >
            <Box sx={{ px: 2, py: 1.25, borderRadius: '18px', bgcolor: 'rgba(255,255,255,0.95)', color: '#1F2937', fontWeight: 800, boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
              🌻 Мы здесь!
            </Box>
          </motion.div>
        </Box>
      </Reveal>
    </PageLayout>
  );
}
