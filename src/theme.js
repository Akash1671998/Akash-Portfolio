import { createTheme, alpha } from '@mui/material/styles';

const BRAND = {
  indigo: '#6366F1',
  violet: '#8B5CF6',
  cyan: '#22D3EE',
  pink: '#EC4899',
};

export const getDesignTokens = (mode) => {
  const isDark = mode === 'dark';

  return {
    palette: {
      mode,
      primary: {
        main: isDark ? '#818CF8' : BRAND.indigo,
        light: isDark ? '#A5B4FC' : '#818CF8',
        dark: isDark ? '#4F46E5' : '#4338CA',
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: isDark ? '#22D3EE' : '#0891B2',
        contrastText: isDark ? '#0B1020' : '#FFFFFF',
      },
      success: { main: isDark ? '#34D399' : '#059669' },
      warning: { main: isDark ? '#FBBF24' : '#D97706' },
      background: {
        default: isDark ? '#070A15' : '#F6F7FB',
        paper: isDark ? '#0E1424' : '#FFFFFF',
      },
      text: {
        primary: isDark ? '#E8ECF8' : '#0F172A',
        secondary: isDark ? alpha('#E8ECF8', 0.66) : alpha('#0F172A', 0.64),
      },
      divider: isDark ? alpha('#8FA0C8', 0.16) : alpha('#0F172A', 0.1),
    },

    shape: { borderRadius: 16 },

    typography: {
      fontFamily: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
      h1: {
        fontFamily: '"Space Grotesk", "Inter", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.03em',
        lineHeight: 1.08,
      },
      h2: {
        fontFamily: '"Space Grotesk", "Inter", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.025em',
        lineHeight: 1.15,
      },
      h3: {
        fontFamily: '"Space Grotesk", "Inter", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.02em',
      },
      h4: { fontFamily: '"Space Grotesk", "Inter", sans-serif', fontWeight: 700 },
      h5: { fontFamily: '"Space Grotesk", "Inter", sans-serif', fontWeight: 600 },
      h6: { fontFamily: '"Space Grotesk", "Inter", sans-serif', fontWeight: 600 },
      subtitle1: { fontWeight: 500 },
      button: { fontWeight: 600, textTransform: 'none', letterSpacing: 0 },
      body1: { lineHeight: 1.72 },
      body2: { lineHeight: 1.7 },
    },

    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { scrollBehavior: 'smooth' },
          body: {
            backgroundColor: isDark ? '#070A15' : '#F6F7FB',
            transition: 'background-color .4s ease, color .4s ease',
          },
          '::selection': {
            background: alpha(BRAND.indigo, 0.35),
          },
          '*::-webkit-scrollbar': { width: 10, height: 10 },
          '*::-webkit-scrollbar-track': { background: 'transparent' },
          '*::-webkit-scrollbar-thumb': {
            borderRadius: 10,
            background: isDark ? alpha('#8FA0C8', 0.28) : alpha('#0F172A', 0.2),
          },
          '*::-webkit-scrollbar-thumb:hover': {
            background: isDark ? alpha('#8FA0C8', 0.45) : alpha('#0F172A', 0.34),
          },
          '@media (prefers-reduced-motion: reduce)': {
            '*': {
              animationDuration: '0.001ms !important',
              transitionDuration: '0.001ms !important',
            },
          },
        },
      },

      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: 999,
            paddingInline: 22,
            paddingBlock: 10,
            transition: 'transform .22s cubic-bezier(.2,.8,.2,1), box-shadow .22s ease',
            '&:hover': { transform: 'translateY(-2px)' },
          },
          containedPrimary: {
            background: `linear-gradient(110deg, ${BRAND.indigo}, ${BRAND.violet})`,
            boxShadow: `0 10px 26px ${alpha(BRAND.indigo, 0.38)}`,
            '&:hover': {
              background: `linear-gradient(110deg, ${BRAND.violet}, ${BRAND.indigo})`,
              boxShadow: `0 16px 34px ${alpha(BRAND.violet, 0.46)}`,
            },
          },
          outlined: { borderWidth: 1.5, '&:hover': { borderWidth: 1.5 } },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: `1px solid ${isDark ? alpha('#8FA0C8', 0.14) : alpha('#0F172A', 0.08)}`,
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            backgroundColor: isDark ? alpha('#121A2E', 0.72) : alpha('#FFFFFF', 0.82),
            boxShadow: isDark
              ? '0 18px 44px rgba(0,0,0,.44)'
              : '0 14px 34px rgba(15,23,42,.07)',
          },
        },
      },

      MuiChip: {
        styleOverrides: {
          root: { fontWeight: 500, borderRadius: 999 },
        },
      },

      MuiPaper: {
        styleOverrides: { root: { backgroundImage: 'none' } },
      },

      MuiLinearProgress: {
        styleOverrides: {
          root: {
            height: 7,
            borderRadius: 999,
            backgroundColor: isDark ? alpha('#8FA0C8', 0.16) : alpha('#0F172A', 0.08),
          },
          bar: {
            borderRadius: 999,
            background: `linear-gradient(90deg, ${BRAND.indigo}, ${BRAND.cyan})`,
          },
        },
      },

      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 24,
            border: `1px solid ${isDark ? alpha('#8FA0C8', 0.16) : alpha('#0F172A', 0.08)}`,
            backgroundImage: 'none',
          },
        },
      },

      MuiTooltip: {
        styleOverrides: {
          tooltip: { borderRadius: 10, fontSize: 12.5, paddingInline: 10, paddingBlock: 6 },
        },
      },

      MuiTab: {
        styleOverrides: {
          root: { textTransform: 'none', fontWeight: 600, minHeight: 48 },
        },
      },
    },
  };
};

export const buildTheme = (mode) => createTheme(getDesignTokens(mode));

export { BRAND };
