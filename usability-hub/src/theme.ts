import type { ThemeConfig } from 'antd';

/**
 * NSW Digital Design System Tokens
 * Mirrors src/theme/nswTokens.ts from the internal component library.
 */
export const nswTokens = {
  brand: { dark: '#002664', light: '#CBEDFD', supplementary: '#146CFD', accent: '#D7153A' },
  grey: { '01': '#22272B', '02': '#495054', '03': '#CDD3D6', '04': '#EBEBEB', offWhite: '#F2F2F2', white: '#FFFFFF' },
  status: { info: '#2E5299', infoBg: '#EAEDF4', success: '#008A07', successBg: '#E5F6E6', warning: '#C95000', warningBg: '#FBEEE5', error: '#B81237', errorBg: '#F7E7EB' },
  interactive: { link: '#002664', focus: '#0085B3', hover: 'rgba(0, 38, 100, 0.1)', whiteOverlay15: 'rgba(255,255,255,0.15)', whiteOverlay20: 'rgba(255,255,255,0.2)', whiteOverlay70: 'rgba(255,255,255,0.7)', whiteOverlay85: 'rgba(255,255,255,0.85)' },
  spacing: { none: 0, xxs: 2, xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48, xxxl: 64 },
  typography: { fontFamily: "'Public Sans', Arial, sans-serif", size: { xs: 12, sm: 13, md: 14, lg: 16, xl: 18, xxl: 24, xxxl: 32 }, weight: { regular: 400, medium: 500, semibold: 600, bold: 700 }, lineHeight: { tight: 1.25, normal: 1.5, relaxed: 1.75 } },
  borders: { radius: 4, radiusLg: 8, width: 1, widthThick: 2 },
  elevation: { none: 'none', sm: '0 1px 2px rgba(0,0,0,0.1)', md: '0 2px 8px rgba(0,0,0,0.12)', lg: '0 4px 16px rgba(0,0,0,0.15)', xl: '0 8px 24px rgba(0,0,0,0.18)' },
  breakpoints: { xs: 0, sm: 576, md: 768, lg: 992, xl: 1200 },
  transition: { fast: '0.15s ease', normal: '0.3s ease', slow: '0.45s ease' },
  layout: { maxWidth: 1200, headerHeight: 64, siderWidth: 240, contentPadding: 24, footerPadding: '16px 24px', headerPadding: '0 24px' },
} as const;

/** Reusable style constants derived from tokens */
export const pageHeader = {
  background: nswTokens.grey.white,
  padding: `0 ${nswTokens.spacing.lg}px`,
  borderBottom: '1px solid #f0f0f0',
  height: 96,
  display: 'flex',
  flexDirection: 'column' as const,
  justifyContent: 'center' as const,
} as const;

export const splitBorder = '1px solid #f0f0f0';
export const summaryRowBg = nswTokens.grey.offWhite;
export const zebraBg = nswTokens.grey.offWhite;
export const formLabelBg = nswTokens.grey.offWhite;

export const nswTheme: ThemeConfig = {
  token: {
    colorPrimary: nswTokens.brand.dark,
    colorLink: nswTokens.brand.dark,
    colorLinkHover: nswTokens.brand.supplementary,
    colorSuccess: nswTokens.status.success,
    colorWarning: nswTokens.status.warning,
    colorError: nswTokens.status.error,
    colorInfo: nswTokens.status.info,
    colorTextBase: nswTokens.grey['01'],
    colorTextSecondary: nswTokens.grey['02'],
    colorBgContainer: nswTokens.grey.white,
    colorBgLayout: nswTokens.grey.offWhite,
    borderRadius: nswTokens.borders.radius,
    borderRadiusLG: nswTokens.borders.radiusLg,
    colorBorder: '#f0f0f0',
    fontFamily: nswTokens.typography.fontFamily,
    fontSize: nswTokens.typography.size.md,
    fontSizeSM: nswTokens.typography.size.sm,
    fontSizeLG: nswTokens.typography.size.lg,
    fontSizeXL: nswTokens.typography.size.xl,
    fontSizeHeading1: nswTokens.typography.size.xxxl,
    fontSizeHeading2: nswTokens.typography.size.xxl,
    fontSizeHeading3: nswTokens.typography.size.xl,
    fontWeightStrong: nswTokens.typography.weight.bold,
    lineHeight: nswTokens.typography.lineHeight.normal,
    padding: nswTokens.spacing.md,
    paddingSM: nswTokens.spacing.sm,
    paddingLG: nswTokens.spacing.lg,
    paddingXL: nswTokens.spacing.xl,
    margin: nswTokens.spacing.md,
    marginSM: nswTokens.spacing.sm,
    marginLG: nswTokens.spacing.lg,
    marginXL: nswTokens.spacing.xl,
    boxShadow: nswTokens.elevation.md,
    boxShadowSecondary: nswTokens.elevation.lg,
    motionDurationFast: '0.15s',
    motionDurationMid: '0.3s',
    motionDurationSlow: '0.45s',
    screenXS: 480,
    screenSM: nswTokens.breakpoints.sm,
    screenMD: nswTokens.breakpoints.md,
    screenLG: nswTokens.breakpoints.lg,
    screenXL: nswTokens.breakpoints.xl,
  },
  components: {
    Button: { primaryColor: nswTokens.grey.white },
    Alert: {
      colorInfoBg: nswTokens.status.infoBg, colorInfoBorder: nswTokens.status.info,
      colorSuccessBg: nswTokens.status.successBg, colorSuccessBorder: nswTokens.status.success,
      colorWarningBg: nswTokens.status.warningBg, colorWarningBorder: nswTokens.status.warning,
      colorErrorBg: nswTokens.status.errorBg, colorErrorBorder: nswTokens.status.error,
    },
    Badge: { colorError: nswTokens.status.error, colorSuccess: nswTokens.status.success, colorWarning: nswTokens.status.warning, colorInfo: nswTokens.status.info },
    Tag: { defaultBg: nswTokens.grey['04'], defaultColor: nswTokens.grey['01'] },
    Card: {
      headerFontSize: nswTokens.typography.size.lg,
      headerFontSizeSM: nswTokens.typography.size.md,
      fontWeightStrong: nswTokens.typography.weight.medium,
    },
    Table: {
      cellPaddingInline: 16,
      cellPaddingBlock: 12,
      cellPaddingInlineSM: 12,
      cellPaddingBlockSM: 8,
      colorText: nswTokens.grey['02'],
    },
    Typography: { linkDecoration: 'underline' },
    Layout: {
      headerBg: nswTokens.brand.dark, headerColor: nswTokens.grey.white, headerHeight: nswTokens.layout.headerHeight,
      headerPadding: nswTokens.layout.headerPadding, footerBg: nswTokens.brand.dark, footerPadding: nswTokens.layout.footerPadding, bodyBg: nswTokens.grey.offWhite,
    },
  },
};
