import { createTheme } from '@mui/material/styles';

// Light, quiet theme: system fonts (no web-font download), one accent color,
// hairline borders instead of heavy shadows.
const ink = '#0f172a';
const muted = '#475569';
const border = '#e2e8f0';
const accent = '#1d4ed8';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: accent, contrastText: '#ffffff' },
    text: { primary: ink, secondary: muted },
    background: { default: '#f8fafc', paper: '#ffffff' },
    divider: border,
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    h1: { fontWeight: 700, fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', letterSpacing: '-0.03em', lineHeight: 1.1 },
    h2: { fontWeight: 700, fontSize: 'clamp(1.75rem, 3.5vw, 2.25rem)', letterSpacing: '-0.02em' },
    h3: { fontWeight: 600, fontSize: '1.25rem', letterSpacing: '-0.01em' },
    h4: { fontWeight: 600, fontSize: '1.0625rem' },
    body1: { fontSize: '1rem', lineHeight: 1.7 },
    body2: { lineHeight: 1.6 },
    overline: { fontWeight: 600, letterSpacing: '0.12em', lineHeight: 2 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { WebkitFontSmoothing: 'antialiased' },
        '::selection': { background: '#dbeafe' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, paddingInline: 20 } },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { outlined: { borderColor: border } },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: {
        root: {
          transition: 'border-color .2s, box-shadow .2s, transform .2s',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 500, background: '#f1f5f9', color: ink, height: 'auto', maxWidth: '100%' },
        // Long labels wrap on narrow screens instead of being cut off.
        label: { whiteSpace: 'normal', paddingTop: 4, paddingBottom: 4 },
      },
    },
    MuiLink: { defaultProps: { underline: 'hover' } },
  },
});

export default theme;
