import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { Floaty, Magnetic } from '../components/fun/motion';

export default function NotFound() {
  return (
    <Container maxWidth='sm' sx={{ py: { xs: 8, md: 14 }, textAlign: 'center' }}>
      <Box sx={{ position: 'relative', height: 200 }}>
        <motion.div
          drag
          dragSnapToOrigin
          whileDrag={{ scale: 1.2, rotate: 10 }}
          style={{ fontSize: 120, display: 'inline-block', cursor: 'grab' }}
        >
          <Floaty amplitude={20} duration={3}>
            🎈
          </Floaty>
        </motion.div>
      </Box>
      <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: { xs: 64, md: 96 }, lineHeight: 1 }}>404</Typography>
      <Typography variant='h5' sx={{ fontWeight: 800, mt: 1 }}>
        Шарик улетел, а страницы здесь нет
      </Typography>
      <Typography color='text.secondary' sx={{ mt: 1 }}>
        Можно подёргать шарик — он вернётся. А мы пока вернёмся на главную.
      </Typography>
      <Magnetic>
        <Button component={RouterLink} to='/' variant='contained' size='large' sx={{ mt: 4 }}>
          🏠 На главную
        </Button>
      </Magnetic>
    </Container>
  );
}
