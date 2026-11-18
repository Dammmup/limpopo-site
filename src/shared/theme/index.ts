import { createTheme, Theme, alpha } from '@mui/material/styles';
import type { PaletteMode } from '@mui/material';

/** Kindergarten teal palette tokens */
export const brand = {
  teal50: '#E8F5F4',
  teal100: '#C7E9E6',
  teal500: '#5AB4AC',
  teal600: '#4FACB7',
  teal700: '#3D9A94',
  green50: '#F0F9F4',
  green100: '#D4EDDC',
  green500: '#8BC99C',
  coral50: '#FFF4F0',
  coral500: '#FF9F7D',
  blue50: '#EFF6FF',
  blue500: '#60A5FA',
  bg: '#FAFBFC',
  ink: '#1F2937',
  muted: '#6B7280',
} as const;

export const BRAND_GRADIENT = `linear-gradient(135deg, ${brand.teal500} 0%, ${brand.teal600} 55%, ${brand.green500} 100%)`;
export const BRAND_GRADIENT_DARK = 'linear-gradient(135deg, #2A6B66 0%, #2F7A72 55%, #3D6B4F 100%)';
export const BRAND_GRADIENT_SOFT = `linear-gradient(135deg, ${brand.teal50} 0%, ${brand.green50} 50%, ${brand.coral50} 100%)`;
export const SOFT_SHADOW = '0 4px 24px rgba(31, 41, 55, 0.06)';
export const SOFT_SHADOW_HOVER = '0 8px 32px rgba(90, 180, 172, 0.18)';

const fontFamily = [
  '"Nunito"',
  '"Sora"',
  '-apple-system',
  'BlinkMacSystemFont',
  '"Segoe UI"',
  'Roboto',
  'sans-serif',
].join(',');

export const getTheme = (mode: PaletteMode): Theme => {
  const isLight = mode === 'light';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isLight ? brand.teal500 : '#7FD8BE',
        light: brand.teal100,
        dark: brand.teal700,
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: isLight ? brand.green500 : '#A7E0D8',
        light: brand.green100,
        dark: '#5FA87A',
        contrastText: brand.ink,
      },
      success: {
        main: '#52B788',
      },
      warning: {
        main: '#F4A261',
      },
      error: {
        main: brand.coral500,
        contrastText: brand.ink,
      },
      info: {
        main: brand.blue500,
      },
      background: isLight
        ? { default: brand.bg, paper: '#FFFFFF' }
        : { default: '#0F1716', paper: '#1A2422' },
      text: isLight
        ? {
            primary: brand.ink,
            secondary: brand.muted,
          }
        : {
            primary: 'rgba(255, 255, 255, 0.92)',
            secondary: 'rgba(255, 255, 255, 0.58)',
          },
      divider: isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.08)',
    },
    shape: {
      borderRadius: 14,
    },
    typography: {
      fontFamily,
      h1: { fontFamily: '"Sora", "Nunito", sans-serif', fontWeight: 700 },
      h2: { fontFamily: '"Sora", "Nunito", sans-serif', fontWeight: 700 },
      h3: { fontFamily: '"Sora", "Nunito", sans-serif', fontWeight: 650 },
      h4: { fontFamily: '"Sora", "Nunito", sans-serif', fontWeight: 650 },
      h5: { fontFamily: '"Sora", "Nunito", sans-serif', fontWeight: 600 },
      h6: { fontFamily: '"Sora", "Nunito", sans-serif', fontWeight: 600 },
      button: {
        textTransform: 'none',
        fontWeight: 650,
        letterSpacing: 0.2,
      },
      subtitle1: { fontWeight: 600 },
      subtitle2: { fontWeight: 600 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            fontFamily,
            backgroundColor: isLight ? brand.bg : '#0F1716',
            backgroundImage: isLight
              ? `radial-gradient(ellipse 80% 50% at 0% -20%, ${alpha(brand.teal500, 0.12)}, transparent),
                 radial-gradient(ellipse 60% 40% at 100% 0%, ${alpha(brand.coral500, 0.08)}, transparent),
                 radial-gradient(ellipse 50% 30% at 50% 100%, ${alpha(brand.green500, 0.08)}, transparent)`
              : 'none',
            backgroundAttachment: 'fixed',
          },
          '*::-webkit-scrollbar': {
            width: 8,
            height: 8,
          },
          '*::-webkit-scrollbar-thumb': {
            backgroundColor: isLight ? brand.teal100 : 'rgba(255,255,255,0.2)',
            borderRadius: 8,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            boxShadow: isLight
              ? '0 1px 0 rgba(0,0,0,0.04), 0 8px 24px rgba(90, 180, 172, 0.12)'
              : '0 4px 24px rgba(0,0,0,0.35)',
          },
        },
      },
      MuiPaper: {
        defaultProps: {
          elevation: 0,
        },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            boxShadow: isLight ? SOFT_SHADOW : '0 4px 24px rgba(0,0,0,0.35)',
            border: isLight ? '1px solid rgba(0,0,0,0.04)' : '1px solid rgba(255,255,255,0.06)',
            transition: 'background-color 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
          },
          rounded: {
            borderRadius: 16,
          },
        },
      },
      MuiCard: {
        defaultProps: {
          elevation: 0,
        },
        styleOverrides: {
          root: {
            borderRadius: 18,
            boxShadow: isLight ? SOFT_SHADOW : '0 4px 24px rgba(0,0,0,0.35)',
            border: isLight ? '1px solid rgba(0,0,0,0.04)' : '1px solid rgba(255,255,255,0.06)',
            transition: 'transform 0.25s ease, box-shadow 0.25s ease',
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 12,
            fontWeight: 650,
            padding: '8px 18px',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
            '&:active': {
              transform: 'scale(0.98)',
            },
          },
          containedPrimary: {
            background: BRAND_GRADIENT,
            boxShadow: `0 6px 16px ${alpha(brand.teal500, 0.35)}`,
            '&:hover': {
              background: BRAND_GRADIENT,
              boxShadow: `0 8px 22px ${alpha(brand.teal500, 0.45)}`,
            },
          },
          outlined: {
            borderWidth: 1.5,
            '&:hover': {
              borderWidth: 1.5,
              backgroundColor: alpha(brand.teal500, 0.06),
            },
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 20,
            boxShadow: '0 24px 64px rgba(31, 41, 55, 0.18)',
            border: '1px solid rgba(0,0,0,0.04)',
          },
        },
      },
      MuiDialogTitle: {
        styleOverrides: {
          root: {
            fontFamily: '"Sora", "Nunito", sans-serif',
            fontWeight: 650,
            padding: '20px 24px 12px',
          },
        },
      },
      MuiDialogContent: {
        styleOverrides: {
          root: {
            padding: '12px 24px 20px',
          },
        },
      },
      MuiDialogActions: {
        styleOverrides: {
          root: {
            padding: '12px 24px 20px',
            gap: 8,
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: 'outlined',
          size: 'small',
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            backgroundColor: isLight ? '#F9FAFB' : 'rgba(255,255,255,0.04)',
            transition: 'box-shadow 0.2s ease, background-color 0.2s ease',
            '&:hover': {
              backgroundColor: isLight ? '#FFFFFF' : 'rgba(255,255,255,0.06)',
            },
            '&.Mui-focused': {
              backgroundColor: isLight ? '#FFFFFF' : 'rgba(255,255,255,0.06)',
              boxShadow: `0 0 0 3px ${alpha(brand.teal500, 0.2)}`,
            },
          },
          notchedOutline: {
            borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            fontWeight: 600,
          },
          // Soft brand look only for default chips — keep success/error/warning/info colors intact
          filled: {
            '&.MuiChip-colorDefault': {
              backgroundColor: isLight ? brand.teal50 : alpha(brand.teal500, 0.22),
              color: isLight ? brand.teal700 : brand.teal100,
            },
          },
        },
      },
      MuiTableHead: {
        styleOverrides: {
          root: {
            '& .MuiTableCell-head': {
              fontWeight: 700,
              backgroundColor: isLight ? brand.teal50 : alpha(brand.teal500, 0.12),
              color: isLight ? brand.teal700 : brand.teal100,
              borderBottom: 'none',
            },
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderColor: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.06)',
          },
        },
      },
      MuiTableContainer: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            border: isLight ? '1px solid rgba(0,0,0,0.04)' : '1px solid rgba(255,255,255,0.06)',
            boxShadow: isLight ? SOFT_SHADOW : 'none',
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 650,
            borderRadius: '12px 12px 0 0',
            minHeight: 44,
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          indicator: {
            height: 3,
            borderRadius: 3,
            background: BRAND_GRADIENT,
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            borderRight: 'none',
            boxShadow: '8px 0 32px rgba(31, 41, 55, 0.08)',
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            transition: 'transform 0.2s ease, background-color 0.2s ease',
            '&:hover': {
              transform: 'scale(1.05)',
            },
          },
        },
      },
      MuiTooltip: {
        defaultProps: {
          arrow: true,
          enterDelay: 280,
        },
        styleOverrides: {
          tooltip: {
            borderRadius: 10,
            fontWeight: 500,
            fontSize: '0.78rem',
            padding: '8px 12px',
            maxWidth: 280,
            lineHeight: 1.35,
          },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: 12,
          },
        },
      },
    },
  });
};

const theme = getTheme('light');

export default theme;
