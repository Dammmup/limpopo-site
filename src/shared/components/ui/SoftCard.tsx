import React from 'react';
import { Card, CardContent, Box, SxProps, Theme } from '@mui/material';
import { motion } from 'framer-motion';
import { SOFT_SHADOW_HOVER } from '../../theme';

interface SoftCardProps {
  children: React.ReactNode;
  padding?: number | string;
  hoverable?: boolean;
  delay?: number;
  sx?: SxProps<Theme>;
}

export default function SoftCard({
  children,
  padding = 2.5,
  hoverable = false,
  delay = 0,
  sx,
}: SoftCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay, ease: 'easeOut' }}
      whileHover={
        hoverable
          ? { y: -3, transition: { duration: 0.2 } }
          : undefined
      }
      whileTap={hoverable ? { scale: 0.985 } : undefined}
      style={{ height: '100%' }}
    >
      <Card
        sx={{
          borderRadius: 3,
          overflow: 'hidden',
          height: '100%',
          ...(hoverable && {
            transition: 'box-shadow 0.25s ease',
            '&:hover': { boxShadow: SOFT_SHADOW_HOVER },
          }),
          ...((sx as object) || {}),
        }}
      >
        <CardContent sx={{ p: padding, '&:last-child': { pb: padding }, height: '100%' }}>
          <Box sx={{ height: '100%' }}>{children}</Box>
        </CardContent>
      </Card>
    </motion.div>
  );
}
