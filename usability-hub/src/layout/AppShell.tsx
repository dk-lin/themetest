import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import type { MenuProps } from 'antd';
import {
  NswLayout as Layout, NswMenu as Menu, NswConfigProvider as ConfigProvider, NswText as Text,
  NswBadge as Badge, NswFloatButton as FloatButton, NswDrawer as Drawer, NswRadio as Radio,
  NswSpace as Space, NswDivider as Divider, NswButton as Button, NswDropdown as Dropdown,
  MenuFoldOutlined, MenuUnfoldOutlined, DashboardOutlined, ToolOutlined,
  SearchOutlined, AuditOutlined, BarChartOutlined, SettingOutlined, ControlOutlined, ReloadOutlined,
  UserOutlined, LogoutOutlined, DownOutlined,
} from '../../../src/components';
import { useAuth } from '../auth';
import { nswTokens } from '../theme';

const { Header, Sider, Content } = Layout;

const menuItems = [
  { key: '/status', icon: <DashboardOutlined />, label: 'Status' },
  { key: '/operations', icon: <ToolOutlined />, label: 'Operations', children: [
    { key: '/operations/error-resolution', label: <span>Error resolution <Badge count={166} size="small" style={{ marginLeft: 4, backgroundColor: nswTokens.status.error }} /></span> },
    { key: '/operations/file-management', label: 'File management' },
    { key: '/operations/suspense-management', label: 'Suspense management' },
  ]},
  { key: '/search', icon: <SearchOutlined />, label: 'Search' },
  { key: '/reconciliation', icon: <AuditOutlined />, label: 'Reconciliation', children: [
    { key: '/reconciliation/import', label: 'Import reconciliation' },
    { key: '/reconciliation/export', label: 'Export reconciliation' },
    { key: '/reconciliation/bank', label: 'Bank reconciliation' },
  ]},
  { key: '/reports', icon: <BarChartOutlined />, label: 'Reports', children: [
    { key: '/reports/transactions', label: 'Transactions' },
    { key: '/reports/payment-channels', label: 'Payment channels' },
    { key: '/reports/client', label: 'Client' },
    { key: '/reports/reversals', label: 'Reversals' },
  ]},
  { key: '/system', icon: <SettingOutlined />, label: 'System', children: [
    { key: '/system/summary', label: 'Summary' },
    { key: '/system/actions', label: 'Actions' },
    { key: '/system/audit', label: 'Audit' },
    { key: '/system/test', label: 'Test' },
  ]},
];

const siderTheme = { components: { Menu: {
  itemColor: nswTokens.grey['01'], itemHoverColor: nswTokens.brand.dark, itemHoverBg: nswTokens.grey.offWhite,
  itemSelectedColor: nswTokens.brand.dark, itemSelectedBg: nswTokens.brand.light,
  itemBg: 'transparent', subMenuItemBg: 'transparent',
  itemBorderRadius: 0, activeBarBorderWidth: 3, fontSize: nswTokens.typography.size.md, itemHeight: 40,
}}};

export default function AppShell() {
  const [collapsed, setCollapsed] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scenario, setScenario] = useState(() => sessionStorage.getItem('pi_scenario') || 'happy');
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuth();

  const selectedKey = location.pathname;
  const changeScenario = (key: string) => {
    setScenario(key);
    sessionStorage.setItem('pi_scenario', key);
    window.dispatchEvent(new Event('pi_scenario_change'));
  };
  const scenarios = [
    { key: 'pre-import', label: 'Pre-import (no data)' },
    { key: 'happy', label: 'Happy path' },
    { key: 'file-error', label: 'File error (BPAY)' },
    { key: 'file-missing', label: 'File missing (BPAY)' },
    { key: 'late-files', label: 'Late file (Service NSW)' },
    { key: 'empty-file', label: 'Empty file (IVR / Web CC)' },
    { key: 'multi-files', label: 'Multiple files (Direct Debit)' },
    { key: 'exported', label: 'All exported (with errors)' },
  ];
  const openKeys = menuItems
    .filter((m) => m.children?.some((c) => selectedKey.startsWith(c.key)))
    .map((m) => m.key);

  const avatarMenuItems: MenuProps['items'] = [
    { key: 'status', label: <Text style={{ fontSize: nswTokens.typography.size.sm, color: nswTokens.grey['02'] }}>Status as: 09/09/2024 13:24:00</Text>, disabled: true },
    { key: 'login', label: <Text style={{ fontSize: nswTokens.typography.size.sm, color: nswTokens.grey['02'] }}>Last login: 09/09/2024 13:24:00</Text>, disabled: true },
    { type: 'divider' },
    { key: 'logout', label: 'Log out', icon: <LogoutOutlined />, danger: true },
  ];

  return (
    <>
    <Layout style={{ height: '100vh', overflow: 'hidden' }}>
      {/* Masthead */}
      <div style={{ background: nswTokens.brand.dark, padding: `${nswTokens.spacing.sm}px ${nswTokens.spacing.md}px`, flexShrink: 0 }}>
        <Text style={{ color: nswTokens.grey.white, fontSize: nswTokens.typography.size.xs, lineHeight: '18px' }}>A NSW Government website</Text>
      </div>

      {/* Header */}
      <Header style={{ background: nswTokens.grey.white, borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', height: 84, padding: `0 ${nswTokens.spacing.lg}px`, lineHeight: '84px', flexShrink: 0, textAlign: 'left', overflow: 'hidden' }}>
        <img src={`${import.meta.env.BASE_URL}nsw-government-logo.png`} alt="NSW Government" style={{ height: 38, marginRight: nswTokens.spacing.md }} />
        <Text strong style={{ fontSize: nswTokens.typography.size.xl, color: nswTokens.brand.dark, whiteSpace: 'nowrap', marginRight: nswTokens.spacing.lg, cursor: 'pointer' }} onClick={() => navigate('/status')}>Payment Integrator v1.0</Text>
        <div style={{ flex: 1 }} />
        <Dropdown menu={{ items: avatarMenuItems, onClick: (info) => { if (info.key === 'logout') { logout(); navigate('/login'); } } }} trigger={['hover']}>
          <Space style={{ cursor: 'pointer' }}>
            <UserOutlined style={{ fontSize: nswTokens.typography.size.md, color: nswTokens.grey['02'] }} />
            <Text style={{ fontSize: nswTokens.typography.size.sm, color: nswTokens.grey['02'] }}>{user}</Text>
            <DownOutlined style={{ fontSize: 10, color: nswTokens.grey['02'] }} />
          </Space>
        </Dropdown>
      </Header>

      {/* Body */}
      <Layout style={{ flex: 1, overflow: 'hidden' }}>
        <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} width={240} collapsedWidth={48} theme="light"
          trigger={
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', padding: collapsed ? 0 : '0 16px', height: 40, borderTop: '1px solid #f0f0f0', cursor: 'pointer' }}>
              {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            </div>
          }
          style={{ background: nswTokens.grey.white, borderRight: '1px solid #f0f0f0', overflow: 'hidden' }}>
          <ConfigProvider theme={siderTheme}>
            <Menu
              aria-label="Main navigation"
              mode="inline"
              selectedKeys={[selectedKey]}
              defaultOpenKeys={openKeys}
              items={menuItems}
              inlineCollapsed={collapsed}
              style={{ border: 'none' }}
              onClick={({ key }) => { navigate(key); setCollapsed(true); }}
            />
          </ConfigProvider>
        </Sider>

        <Content style={{ overflow: 'auto', background: nswTokens.grey.offWhite }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>

    <FloatButton
      icon={<ControlOutlined />}
      tooltip="Test controls"
      type="primary"
      onClick={() => setDrawerOpen(true)}
    />

    <Drawer title="Test controls" open={drawerOpen} onClose={() => setDrawerOpen(false)} width={320}>
      <Text type="secondary" style={{ display: 'block', marginBottom: nswTokens.spacing.md, fontSize: nswTokens.typography.size.sm }}>
        Select a scenario to control the Status page state.
      </Text>
      <Radio.Group value={scenario} onChange={(e) => changeScenario(e.target.value)} style={{ width: '100%' }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          {scenarios.map(s => (
            <Radio key={s.key} value={s.key}>{s.label}</Radio>
          ))}
        </Space>
      </Radio.Group>
      <Divider />
      <Space direction="vertical" style={{ width: '100%' }}>
        <Button block onClick={() => { changeScenario('happy'); }}>
          <ReloadOutlined /> Reset to default
        </Button>
        <Button block onClick={() => { setDrawerOpen(false); navigate('/system/data-fields'); }}>
          Data fields reference
        </Button>
      </Space>
    </Drawer>
    </>
  );
}
