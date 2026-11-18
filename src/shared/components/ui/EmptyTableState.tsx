import React from 'react';
import { TableRow, TableCell, Typography, Box } from '@mui/material';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import { motion } from 'framer-motion';

interface EmptyTableStateProps {
  colSpan: number;
  message?: string;
  hint?: string;
}

/** Пустое состояние таблицы с лёгкой анимацией */
export default function EmptyTableState({
  colSpan,
  message = 'Нет записей',
  hint,
}: EmptyTableStateProps) {
  return (
    <TableRow>
      <TableCell colSpan={colSpan} align="center" sx={{ py: 5, border: 0 }}>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 0.75,
              color: 'text.secondary',
            }}
          >
            <InboxOutlinedIcon sx={{ fontSize: 36, opacity: 0.45 }} />
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {message}
            </Typography>
            {hint && (
              <Typography variant="caption" color="text.disabled" sx={{ maxWidth: 360 }}>
                {hint}
              </Typography>
            )}
          </Box>
        </motion.div>
      </TableCell>
    </TableRow>
  );
}
