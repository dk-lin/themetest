import type { ThemeConfig } from 'antd';

export const nswTokens = {
  brand: { dark: '#002664', light: '#CBEDFD', supplementary: '#146CFD', accent: '#D7153A' },
  grey: { '01': '#22272B', '02': '#495054', '03': '#CDD3D6', '04': '#EBEBEB', offWhite: '#F2F2F2', white: '#FFFFFF' },
  status: { info: '#2E5299', infoBg: '#EAEDF4', success: '#008A07', successBg: '#E5F6E6', warning: '#C95000', warningBg: '#FBEEE5', error: '#B81237', errorBg: '#F7E7EB' },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 },
  typography: { fontFamily: "'Public Sans', Arial, sans-serif" },
  borders: { radius: 4 },
} as const;

export const nswTheme: ThemeConfig = {
  token: {
    colorPrimary: nswTokens.brand.dark,
    colorLink: nswTokens.brand.dark,
    colorLinkHover: nswTokens.brand.supplementary,
    colorError: nswTokens.status.error,
    colorErrorBg: nswTokens.status.errorBg,
    colorErrorBorder: nswTokens.status.error,
    fontFamily: nswTokens.typography.fontFamily,
    borderRadius: nswTokens.borders.radius,
    colorBgLayout: '#F5F5F5',
  },
  components: {
    Typography: {
      linkDecoration: 'underline',
    },
  },
};
