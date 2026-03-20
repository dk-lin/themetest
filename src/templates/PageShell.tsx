/**
 * Shared page shell for all page templates.
 * Matches NSW DDS application layout pattern:
 *
 *   ┌─────────────────────────────────────────┐
 *   │  A NSW Government website  (dark banner) │
 *   ├──────┬──────────────────────┬───────────┤
 *   │ Logo │  Tab Nav             │   Logout  │  ← light header
 *   ├──────┼──────────────────────┴───────────┤
 *   │ Side │  Breadcrumb / Title / Content    │  ← light sidebar + offWhite content
 *   │ menu │                                  │
 *   └──────┴──────────────────────────────────┘
 */
import React from 'react';
import { Menu, ConfigProvider } from 'antd';
import {
  BarChartOutlined,
  FormOutlined,
  FileOutlined,
  ProfileOutlined,
  DollarOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { NswBreadcrumb } from '../components/NswBreadcrumb';
import { nswTokens } from '../theme';

export interface PageShellProps {
  children: React.ReactNode;
  selectedKey: string;
  breadcrumbs: string[];
  title?: string;
}

const sideMenuItems = [
  { key: 'dashboard', icon: <BarChartOutlined />, label: 'Dashboard', children: [
    { key: 'dashboard-analysis', label: 'Analysis' },
    { key: 'dashboard-monitor', label: 'Monitor' },
    { key: 'dashboard-workplace', label: 'Workplace' },
  ]},
  { key: 'form', icon: <FormOutlined />, label: 'Form', children: [
    { key: 'form-basic', label: 'Basic Form' },
    { key: 'form-step', label: 'Step Form' },
    { key: 'form-advanced', label: 'Advanced Form' },
  ]},
  { key: 'list', icon: <FileOutlined />, label: 'List', children: [
    { key: 'list-table', label: 'Table List' },
    { key: 'list-basic', label: 'Basic List' },
    { key: 'list-card', label: 'Card List' },
    { key: 'list-search', label: 'Search' },
  ]},
  { key: 'profile', icon: <ProfileOutlined />, label: 'Profile', children: [
    { key: 'profile-basic', label: 'Basic' },
    { key: 'profile-advanced', label: 'Advanced' },
  ]},
  { key: 'result', icon: <DollarOutlined />, label: 'Result', children: [
    { key: 'result-success', label: 'Success' },
    { key: 'result-fail', label: 'Fail' },
  ]},
  { key: 'account', icon: <UserOutlined />, label: 'Account', children: [
    { key: 'account-center', label: 'Center' },
    { key: 'account-settings', label: 'Settings' },
  ]},
];

/**
 * Shared page shell — NSW DDS light layout.
 * Dark gov banner → light header → light sidebar + offWhite content.
 */
export const PageShell: React.FC<PageShellProps> = ({ children, selectedKey, breadcrumbs, title }) => (
  <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: nswTokens.grey.offWhite }}>
    {/* NSW Government banner */}
    <div style={{
      background: nswTokens.brand.dark,
      color: nswTokens.grey.white,
      fontSize: nswTokens.typography.size.xs,
      padding: '4px 16px',
      lineHeight: '20px',
    }}>
      A NSW Government website
    </div>

    {/* Light header */}
    <div style={{
      background: nswTokens.grey.white,
      borderBottom: `${nswTokens.borders.width}px solid ${nswTokens.grey['03']}`,
      display: 'flex',
      alignItems: 'center',
      height: nswTokens.layout.headerHeight,
      padding: '0 24px',
    }}>
      {/* Logo / app name */}
      <div style={{
        fontWeight: nswTokens.typography.weight.bold,
        fontSize: nswTokens.typography.size.lg,
        color: nswTokens.brand.dark,
        marginRight: 48,
        whiteSpace: 'nowrap',
      }}>
        Revenue NSW
      </div>
      {/* Spacer */}
      <div style={{ flex: 1 }} />
      {/* Logout placeholder */}
      <span style={{ color: nswTokens.grey['02'], fontSize: nswTokens.typography.size.sm }}>Logout</span>
    </div>

    {/* Body: sidebar + content */}
    <div style={{ display: 'flex', flex: 1 }}>
      {/* Light sidebar */}
      <nav style={{
        width: nswTokens.layout.siderWidth,
        flexShrink: 0,
        background: nswTokens.grey.white,
        borderRight: `${nswTokens.borders.width}px solid ${nswTokens.grey['03']}`,
        paddingTop: 8,
      }}>
        <ConfigProvider theme={{ components: { Menu: {
          itemColor: nswTokens.grey['01'],
          itemHoverColor: nswTokens.brand.dark,
          itemHoverBg: nswTokens.grey.offWhite,
          itemSelectedColor: nswTokens.brand.dark,
          itemSelectedBg: nswTokens.brand.light,
          itemBg: 'transparent',
          subMenuItemBg: 'transparent',
        }}}}>
          <Menu
            mode="inline"
            selectedKeys={[selectedKey]}
            defaultOpenKeys={[selectedKey.split('-')[0]]}
            items={sideMenuItems}
            style={{ border: 'none' }}
          />
        </ConfigProvider>
      </nav>

      {/* Content area */}
      <main style={{ flex: 1, padding: nswTokens.layout.contentPadding }}>
        <NswBreadcrumb
          aria-label="Breadcrumb"
          items={breadcrumbs.map(t => ({ title: t }))}
          style={{ marginBottom: nswTokens.spacing.sm }}
        />
        {title && (
          <h1 style={{
            margin: `0 0 ${nswTokens.spacing.lg}px`,
            fontSize: nswTokens.typography.size.xxl,
            fontWeight: nswTokens.typography.weight.semibold,
            color: nswTokens.grey['01'],
          }}>
            {title}
          </h1>
        )}
        {children}
      </main>
    </div>
  </div>
);
