import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogProps,
  IconButton,
  Box,
  Typography,
  Zoom,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { BRAND_GRADIENT, brand } from '../../theme';

interface SoftDialogProps extends Omit<DialogProps, 'title'> {
  title?: React.ReactNode;
  subtitle?: string;
  actions?: React.ReactNode;
  onClose?: (event?: any, reason?: 'backdropClick' | 'escapeKeyDown') => void;
  hideCloseButton?: boolean;
  gradientHeader?: boolean;
}

export default function SoftDialog({
  title,
  subtitle,
  actions,
  children,
  onClose,
  hideCloseButton = false,
  gradientHeader = false,
  PaperProps,
  BackdropProps,
  ...dialogProps
}: SoftDialogProps) {
  return (
    <Dialog
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      TransitionComponent={Zoom}
      transitionDuration={260}
      BackdropProps={{
        sx: {
          backgroundColor: 'rgba(15, 23, 22, 0.45)',
          backdropFilter: 'blur(6px)',
        },
        ...BackdropProps,
      }}
      PaperProps={{
        ...PaperProps,
        sx: {
          borderRadius: 3.5,
          overflow: 'hidden',
          ...(PaperProps as any)?.sx,
        },
      }}
      {...dialogProps}
    >
      {(title || !hideCloseButton) && (
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 1,
            ...(gradientHeader && {
              background: BRAND_GRADIENT,
              color: 'white',
              pb: 2.5,
            }),
          }}
        >
          <Box sx={{ minWidth: 0, pr: 1 }}>
            {typeof title === 'string' ? (
              <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
                {title}
              </Typography>
            ) : (
              title
            )}
            {subtitle && (
              <Typography
                variant="body2"
                sx={{
                  mt: 0.5,
                  opacity: gradientHeader ? 0.9 : 1,
                  color: gradientHeader ? 'inherit' : 'text.secondary',
                }}
              >
                {subtitle}
              </Typography>
            )}
          </Box>
          {!hideCloseButton && onClose && (
            <IconButton
              onClick={(e) => onClose(e, 'escapeKeyDown')}
              size="small"
              sx={{
                color: gradientHeader ? 'white' : 'text.secondary',
                bgcolor: gradientHeader ? 'rgba(255,255,255,0.15)' : brand.teal50,
                transition: 'transform 0.2s ease, background-color 0.2s ease',
                '&:hover': {
                  bgcolor: gradientHeader ? 'rgba(255,255,255,0.25)' : brand.teal100,
                  transform: 'scale(1.06)',
                },
              }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          )}
        </DialogTitle>
      )}
      <DialogContent dividers={Boolean(title) && !gradientHeader}>{children}</DialogContent>
      {actions && <DialogActions>{actions}</DialogActions>}
    </Dialog>
  );
}
