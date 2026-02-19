import type { ThemeConfig } from 'antd';
import { nswTokens } from './nswTokens';

export { nswTokens } from './nswTokens';

/**
 * NSW DDS themed Ant Design configuration
 * Maps nswTokens to Ant Design's ThemeConfig system.
 */
export const nswTheme: ThemeConfig = {
  token: {
    // Brand colors
    colorPrimary: nswTokens.brand.dark,
    colorLink: nswTokens.brand.dark,
    colorLinkHover: nswTokens.brand.supplementary,

    // Status colors
    colorSuccess: nswTokens.status.success,
    colorWarning: nswTokens.status.warning,
    colorError: nswTokens.status.error,
    colorInfo: nswTokens.status.info,

    // Text colors
    colorTextBase: nswTokens.grey['01'],
    colorTextSecondary: nswTokens.grey['02'],

    // Background colors
    colorBgContainer: nswTokens.grey.white,
    colorBgLayout: nswTokens.grey.offWhite,

    // Border
    borderRadius: nswTokens.borders.radius,
    borderRadiusLG: nswTokens.borders.radiusLg,
    colorBorder: nswTokens.grey['03'],

    // Typography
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

    // Spacing
    padding: nswTokens.spacing.md,
    paddingSM: nswTokens.spacing.sm,
    paddingLG: nswTokens.spacing.lg,
    paddingXL: nswTokens.spacing.xl,
    margin: nswTokens.spacing.md,
    marginSM: nswTokens.spacing.sm,
    marginLG: nswTokens.spacing.lg,
    marginXL: nswTokens.spacing.xl,

    // Elevation
    boxShadow: nswTokens.elevation.md,
    boxShadowSecondary: nswTokens.elevation.lg,

    // Motion
    motionDurationFast: '0.15s',
    motionDurationMid: '0.3s',
    motionDurationSlow: '0.45s',

    // Screens — antd expects max-width values for each breakpoint tier.
    // screenXS must be >= 480 (antd's internal screenXSMin).
    screenXS: 480,
    screenSM: nswTokens.breakpoints.sm,
    screenMD: nswTokens.breakpoints.md,
    screenLG: nswTokens.breakpoints.lg,
    screenXL: nswTokens.breakpoints.xl,
  },
  components: {
    Button: {
      primaryColor: nswTokens.grey.white,
    },
    Alert: {
      colorInfoBg: nswTokens.status.infoBg,
      colorInfoBorder: nswTokens.status.info,
      colorSuccessBg: nswTokens.status.successBg,
      colorSuccessBorder: nswTokens.status.success,
      colorWarningBg: nswTokens.status.warningBg,
      colorWarningBorder: nswTokens.status.warning,
      colorErrorBg: nswTokens.status.errorBg,
      colorErrorBorder: nswTokens.status.error,
    },
    Badge: {
      colorError: nswTokens.status.error,
      colorSuccess: nswTokens.status.success,
      colorWarning: nswTokens.status.warning,
      colorInfo: nswTokens.status.info,
    },
    Progress: {
      defaultColor: nswTokens.brand.dark,
      circleTextColor: nswTokens.grey['01'],
    },
    Steps: {
      colorPrimary: nswTokens.brand.dark,
      colorError: nswTokens.status.error,
    },
    Timeline: {
      dotBg: nswTokens.grey.white,
    },
    Result: {
      colorSuccess: nswTokens.status.success,
      colorError: nswTokens.status.error,
      colorWarning: nswTokens.status.warning,
      colorInfo: nswTokens.status.info,
    },
    Tag: {
      defaultBg: nswTokens.grey['04'],
      defaultColor: nswTokens.grey['01'],
    },
    Message: {
      colorInfo: nswTokens.status.info,
      colorSuccess: nswTokens.status.success,
      colorWarning: nswTokens.status.warning,
      colorError: nswTokens.status.error,
    },
    Notification: {
      colorInfo: nswTokens.status.info,
      colorSuccess: nswTokens.status.success,
      colorWarning: nswTokens.status.warning,
      colorError: nswTokens.status.error,
    },
    Layout: {
      headerBg: nswTokens.brand.dark,
      headerColor: nswTokens.grey.white,
      headerHeight: nswTokens.layout.headerHeight,
      headerPadding: nswTokens.layout.headerPadding,
      footerBg: nswTokens.brand.dark,
      footerPadding: nswTokens.layout.footerPadding,
      bodyBg: nswTokens.grey.offWhite,
    },
    Menu: {
      horizontalItemSelectedColor: nswTokens.grey.white,
      horizontalItemSelectedBg: nswTokens.interactive.whiteOverlay20,
      horizontalItemHoverColor: nswTokens.grey.white,
      horizontalItemHoverBg: nswTokens.interactive.whiteOverlay15,
      horizontalItemBorderRadius: nswTokens.borders.radius,
      itemColor: nswTokens.interactive.whiteOverlay85,
      itemBg: 'transparent',
      itemHoverColor: nswTokens.grey.white,
      itemHoverBg: nswTokens.interactive.whiteOverlay15,
      itemSelectedColor: nswTokens.grey.white,
      itemSelectedBg: nswTokens.interactive.whiteOverlay20,
    },
  },
};
