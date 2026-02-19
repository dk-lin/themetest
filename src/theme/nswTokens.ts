/**
 * NSW Digital Design System Tokens
 * Source: https://designsystem.nsw.gov.au
 * Version: 3.24.2
 *
 * Single source of truth for all design tokens used across
 * NSW DDS wrapper components and Ant Design theme mapping.
 */

export const nswTokens = {
  // ── Brand Colors ──
  brand: {
    dark: '#002664',
    light: '#CBEDFD',
    supplementary: '#146CFD',
    accent: '#D7153A',
  },

  // ── Grey Scale ──
  grey: {
    '01': '#22272B',
    '02': '#495054',
    '03': '#CDD3D6',
    '04': '#EBEBEB',
    offWhite: '#F2F2F2',
    white: '#FFFFFF',
  },

  // ── Status Colors ──
  status: {
    info: '#2E5299',
    infoBg: '#EAEDF4',
    success: '#008A07',
    successBg: '#E5F6E6',
    warning: '#C95000',
    warningBg: '#FBEEE5',
    error: '#B81237',
    errorBg: '#F7E7EB',
  },

  // ── Interactive ──
  interactive: {
    link: '#002664',
    focus: '#0085B3',
    hover: 'rgba(0, 38, 100, 0.1)',
    whiteOverlay15: 'rgba(255,255,255,0.15)',
    whiteOverlay20: 'rgba(255,255,255,0.2)',
    whiteOverlay70: 'rgba(255,255,255,0.7)',
    whiteOverlay85: 'rgba(255,255,255,0.85)',
  },

  // ── Spacing (4px base grid) ──
  spacing: {
    none: 0,
    xxs: 2,
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
  },

  // ── Typography ──
  typography: {
    fontFamily: "'Public Sans', Arial, sans-serif",
    size: {
      xs: 12,
      sm: 13,
      md: 14,
      lg: 16,
      xl: 18,
      xxl: 24,
      xxxl: 32,
    },
    weight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  },

  // ── Borders ──
  borders: {
    radius: 4,
    radiusLg: 8,
    width: 1,
    widthThick: 2,
  },

  // ── Elevation / Shadows ──
  elevation: {
    none: 'none',
    sm: '0 1px 2px rgba(0,0,0,0.1)',
    md: '0 2px 8px rgba(0,0,0,0.12)',
    lg: '0 4px 16px rgba(0,0,0,0.15)',
    xl: '0 8px 24px rgba(0,0,0,0.18)',
  },

  // ── Breakpoints ──
  breakpoints: {
    xs: 0,
    sm: 576,
    md: 768,
    lg: 992,
    xl: 1200,
  },

  // ── Transitions ──
  transition: {
    fast: '0.15s ease',
    normal: '0.3s ease',
    slow: '0.45s ease',
  },

  // ── Layout ──
  layout: {
    maxWidth: 1200,
    headerHeight: 64,
    siderWidth: 240,
    contentPadding: 24,
    footerPadding: '16px 24px',
    headerPadding: '0 24px',
  },
} as const;

export type NswTokens = typeof nswTokens;
