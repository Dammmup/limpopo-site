import React from 'react';
import { Box, SxProps, Theme } from '@mui/material';
import { motion } from 'framer-motion';
import { BRAND_GRADIENT_SOFT } from '../../theme';

interface PageShellProps {
  children: React.ReactNode;
  /** Soft atmospheric background wash */
  withAtmosphere?: boolean;
  sx?: SxProps<Theme>;
}

export default function PageShell({
  children,
  withAtmosphere = true,
  sx,
}: PageShellProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      style={{ width: '100%' }}
    >
      <Box
        sx={{
          width: '100%',
          minHeight: 'calc(100vh - 120px)',
          position: 'relative',
          ...(withAtmosphere && {
            '&::before': {
              content: '""',
              position: 'absolute',
              inset: { xs: -8, sm: -16 },
              borderRadius: 4,
              background: (theme: Theme) =>
                theme.palette.mode === 'dark' ? 'transparent' : BRAND_GRADIENT_SOFT,
              opacity: 0.45,
              pointerEvents: 'none',
              zIndex: 0,
            },
          }),
          ...((sx as object) || {}),
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1, width: '100%' }}>{children}</Box>
      </Box>
    </motion.div>
  );
}
