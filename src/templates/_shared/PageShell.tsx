/**
 * Shared page shell for Payment Integrator Demo stories.
 * Provides the NSW Government masthead, header, collapsible sidebar, and content area.
 */
import { useState, type ReactNode } from 'react';
import { ConfigProvider, Badge } from 'antd';
import {
  MenuFoldOutlined, MenuUnfoldOutlined, DashboardOutlined, ToolOutlined,
  SearchOutlined, AuditOutlined, BarChartOutlined, SettingOutlined,
} from '@ant-design/icons';
import { NswLayout } from '../../components/NswLayout';
import { NswMenu } from '../../components/NswMenu';
import { NswBreadcrumb } from '../../components/NswBreadcrumb';
import { NswBadge } from '../../components/NswBadge';
import { NswTitle, NswText } from '../../components/NswTypography';
import { nswTokens } from '../../theme';
import nswLogo from '../../assets/nsw-government-logo.png';

const storyRoutes: Record<string, string> = {
  status: 'payment-integrator-demo-status-summary--default',
  transactions: 'payment-integrator-demo-transaction-list--default',
  'error-resolution': 'payment-integrator-demo-error-resolution--default',
  'file-management': 'payment-integrator-demo-file-management--default',
  'import-reconciliation': 'payment-integrator-demo-import-reconciliation--default',
  'payment-channels': 'payment-integrator-demo-payment-channels--default',
  reversals: 'payment-integrator-demo-reversals--default',
};
const nav = (key: string) => {
  const id = storyRoutes[key];
  if (id && window.top) window.top.location.href = window.top.location.pathname + '?path=/story/' + id;
};

const sideMenuItems = [
  { key: 'status', icon: <DashboardOutlined />, label: 'Status' },
  { key: 'operations', icon: <ToolOutlined />, label: 'Operations', children: [
    { key: 'error-resolution', label: <span>Error resolution <Badge count={200} size="small" style={{ marginLeft: 4 }} /></span> },
    { key: 'file-management', label: 'File management' },
    { key: 'suspense-management', label: 'Suspense management' },
  ]},
  { key: 'search', icon: <SearchOutlined />, label: 'Search' },
  { key: 'reconciliation', icon: <AuditOutlined />, label: 'Reconciliation', children: [
    { key: 'import-reconciliation', label: 'Import reconciliation' },
    { key: 'bank-reconciliation', label: 'Bank reconciliation' },
  ]},
  { key: 'reports', icon: <BarChartOutlined />, label: 'Reports', children: [
    { key: 'transactions', label: 'Transactions' },
    { key: 'payment-channels', label: 'Payment channels' },
    { key: 'client', label: 'Client' },
    { key: 'reversals', label: 'Reversals' },
  ]},
  { key: 'system', icon: <SettingOutlined />, label: 'System', children: [
    { key: 'summary', label: 'Summary' },
    { key: 'actions', label: 'Actions' },
    { key: 'audit', label: 'Audit' },
  ]},
];

const siderTheme = { components: { Menu: {
  itemColor: 'rgba(0,0,0,0.85)', itemHoverColor: nswTokens.brand.dark, itemHoverBg: nswTokens.grey.offWhite,
  itemSelectedColor: nswTokens.brand.dark, itemSelectedBg: nswTokens.brand.light,
  itemBg: 'transparent', subMenuItemBg: 'transparent',
  itemBorderRadius: 0, activeBarBorderWidth: 3, fontSize: 14, itemHeight: 40,
}}};

interface PageShellProps {
  selectedKey: string;
  breadcrumb: { label: string; active?: boolean }[];
  title: string;
  /** Optional right-side element in the header (e.g. badge, button) */
  headerExtra?: ReactNode;
  /** Optional tabs rendered below the title */
  headerTabs?: ReactNode;
  children: ReactNode;
}

export default function PageShell({ selectedKey, breadcrumb, title, headerExtra, headerTabs, children }: PageShellProps) {
  const [collapsed, setCollapsed] = useState(false);

  const openKeys = sideMenuItems
    .filter((m) => m.children?.some((c) => c.key === selectedKey))
    .map((m) => m.key);

  return (
    <NswLayout style={{ minHeight: '100vh' }}>
      <div style={{ background: nswTokens.brand.dark, padding: '8px 16px' }}>
        <NswText style={{ color: nswTokens.grey.white, fontSize: 12, lineHeight: '18px' }}>A NSW Government website</NswText>
      </div>
      <NswLayout.Header style={{ background: nswTokens.grey.white, borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', height: 48, padding: '0 16px', lineHeight: '48px' }}>
        <img src={nswLogo} alt="NSW Government" style={{ height: 22, marginRight: 8 }} />
        <NswText strong style={{ fontSize: 16, color: nswTokens.brand.dark, whiteSpace: 'nowrap', marginRight: nswTokens.spacing.lg }}>Payment Integrator</NswText>
        <div style={{ flex: 1 }} />
        <NswText type="secondary" style={{ marginRight: nswTokens.spacing.lg, fontSize: 14 }}>Status as 13:06 25/02/2026</NswText>
        <NswText style={{ cursor: 'pointer', fontSize: 14 }}>Logout</NswText>
      </NswLayout.Header>
      <NswLayout>
        <NswLayout.Sider
          aria-label="Main navigation" collapsible collapsed={collapsed} onCollapse={setCollapsed}
          width={240} collapsedWidth={48} theme="light"
          trigger={
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', padding: collapsed ? 0 : '0 16px', height: 40, borderTop: '1px solid #f0f0f0', cursor: 'pointer' }}>
              {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            </div>
          }
          style={{ background: nswTokens.grey.white, borderRight: '1px solid #f0f0f0', overflow: 'auto', position: 'sticky', top: 0, height: '100vh', alignSelf: 'flex-start' }}
        >
          <ConfigProvider theme={siderTheme}>
            <NswMenu
              aria-label="Main navigation" mode="inline"
              selectedKeys={[selectedKey]}
              defaultOpenKeys={collapsed ? [] : openKeys}
              items={sideMenuItems} inlineCollapsed={collapsed}
              style={{ border: 'none' }}
              onClick={({ key }) => nav(key)}
            />
          </ConfigProvider>
        </NswLayout.Sider>
        <NswLayout style={{ background: '#F5F5F5' }}>
          <div style={{ background: nswTokens.grey.white, padding: '16px 24px', borderBottom: headerTabs ? undefined : '1px solid #f0f0f0' }}>
            <NswBreadcrumb showHome={false} items={breadcrumb.map((b) => ({
              title: b.active ? <NswText>{b.label}</NswText> : <NswText type="secondary">{b.label}</NswText>,
            }))} style={{ marginBottom: nswTokens.spacing.sm }} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <NswTitle level={4} style={{ margin: 0 }}>{title}</NswTitle>
              {headerExtra}
            </div>
            {headerTabs}
          </div>
          <NswLayout.Content style={{ padding: nswTokens.spacing.lg, overflow: 'auto' }}>
            {children}
          </NswLayout.Content>
        </NswLayout>
      </NswLayout>
    </NswLayout>
  );
}
