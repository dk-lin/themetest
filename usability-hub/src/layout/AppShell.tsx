import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu, ConfigProvider, Typography, Badge, FloatButton, Drawer, Radio, Space, Divider, Button } from 'antd';
import {
  MenuFoldOutlined, MenuUnfoldOutlined, DashboardOutlined, ToolOutlined,
  SearchOutlined, AuditOutlined, BarChartOutlined, SettingOutlined, ControlOutlined, ReloadOutlined,
} from '@ant-design/icons';
import { useAuth } from '../auth';
import { nswTokens } from '../theme';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const menuItems = [
  { key: '/status', icon: <DashboardOutlined />, label: 'Status' },
  { key: '/operations', icon: <ToolOutlined />, label: 'Operations', children: [
    { key: '/operations/error-resolution', label: <span>Error resolution <Badge count={157} size="small" style={{ marginLeft: 4, backgroundColor: '#B81237' }} /></span> },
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
  itemColor: 'rgba(0,0,0,0.85)', itemHoverColor: nswTokens.brand.dark, itemHoverBg: nswTokens.grey.offWhite,
  itemSelectedColor: nswTokens.brand.dark, itemSelectedBg: nswTokens.brand.light,
  itemBg: 'transparent', subMenuItemBg: 'transparent',
  itemBorderRadius: 0, activeBarBorderWidth: 3, fontSize: 14, itemHeight: 40,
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

  return (
    <>
    <Layout style={{ height: '100vh', overflow: 'hidden' }}>
      {/* Masthead */}
      <div style={{ background: nswTokens.brand.dark, padding: `${nswTokens.spacing.sm}px ${nswTokens.spacing.md}px`, flexShrink: 0 }}>
        <Text style={{ color: nswTokens.grey.white, fontSize: nswTokens.typography.size.xs, lineHeight: '18px' }}>A NSW Government website</Text>
      </div>

      {/* Header */}
      <Header style={{ background: nswTokens.grey.white, borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', height: 48, padding: `0 ${nswTokens.spacing.md}px`, lineHeight: '48px', flexShrink: 0, textAlign: 'left' }}>
        <img src={`${import.meta.env.BASE_URL}nsw-government-logo.png`} alt="NSW Government" style={{ height: 22, marginRight: nswTokens.spacing.sm }} />
        <Text strong style={{ fontSize: nswTokens.typography.size.lg, color: nswTokens.brand.dark, whiteSpace: 'nowrap', marginRight: nswTokens.spacing.lg }}>Payment Integrator v1.0</Text>
        <div style={{ flex: 1 }} />
        <Text style={{ marginRight: nswTokens.spacing.md, fontSize: nswTokens.typography.size.sm, color: nswTokens.grey['02'] }}>Status as: 09SEP24 1324 AEST</Text>
        <Text style={{ marginRight: nswTokens.spacing.md, fontSize: nswTokens.typography.size.sm, color: nswTokens.grey['02'] }}>Last login: 09SEP24 1324 AEST</Text>
        <Text style={{ cursor: 'pointer', fontSize: nswTokens.typography.size.sm, fontWeight: nswTokens.typography.weight.bold, color: nswTokens.brand.dark, textDecoration: 'underline' }} onClick={() => { logout(); navigate('/login'); }}>
          Logout ({user})
        </Text>
      </Header>

      {/* Body */}
      <Layout style={{ flex: 1, overflow: 'hidden' }}>
        <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} width={240} collapsedWidth={48} theme="light"
          trigger={
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', padding: collapsed ? 0 : '0 16px', height: 40, borderTop: '1px solid #f0f0f0', cursor: 'pointer' }}>
              {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            </div>
          }
          style={{ background: '#fff', borderRight: '1px solid #f0f0f0', overflow: 'hidden' }}>
          <ConfigProvider theme={siderTheme}>
            <Menu
              mode="inline"
              selectedKeys={[selectedKey]}
              defaultOpenKeys={openKeys}
              items={menuItems}
              inlineCollapsed={collapsed}
              style={{ border: 'none' }}
              onClick={({ key }) => navigate(key)}
            />
          </ConfigProvider>
        </Sider>

        <Content style={{ overflow: 'auto', background: '#F5F5F5' }}>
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
      <Text type="secondary" style={{ display: 'block', marginBottom: 16, fontSize: 13 }}>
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
