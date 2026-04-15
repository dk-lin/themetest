import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu, ConfigProvider, Typography, Badge, Button } from 'antd';
import {
  MenuFoldOutlined, MenuUnfoldOutlined, DashboardOutlined, ToolOutlined,
  SearchOutlined, AuditOutlined, BarChartOutlined, SettingOutlined, BugOutlined, SunOutlined,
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
  ]},
];

const siderTheme = { components: { Menu: {
  itemColor: 'rgba(0,0,0,0.85)', itemHoverColor: nswTokens.brand.dark, itemHoverBg: nswTokens.grey.offWhite,
  itemSelectedColor: nswTokens.brand.dark, itemSelectedBg: nswTokens.brand.light,
  itemBg: 'transparent', subMenuItemBg: 'transparent',
  itemBorderRadius: 0, activeBarBorderWidth: 3, fontSize: 14, itemHeight: 40,
}}};

export default function AppShell() {
  const [collapsed, setCollapsed] = useState(false);
  const [testMode, setTestMode] = useState(() => sessionStorage.getItem('pi_test') === '1');
  const [morningMode, setMorningMode] = useState(() => sessionStorage.getItem('pi_morning') === '1');
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuth();

  const selectedKey = location.pathname;
  const openKeys = menuItems
    .filter((m) => m.children?.some((c) => selectedKey.startsWith(c.key)))
    .map((m) => m.key);

  return (
    <Layout style={{ height: '100vh', overflow: 'hidden' }}>
      {/* Masthead */}
      <div style={{ background: nswTokens.brand.dark, padding: '8px 16px', flexShrink: 0 }}>
        <Text style={{ color: '#fff', fontSize: 12, lineHeight: '18px' }}>A NSW Government website</Text>
      </div>

      {/* Header */}
      <Header style={{ background: '#fff', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', height: 48, padding: '0 16px', lineHeight: '48px', flexShrink: 0 }}>
        <Text strong style={{ fontSize: 16, color: nswTokens.brand.dark, whiteSpace: 'nowrap', marginRight: nswTokens.spacing.lg }}>Payment Integrator</Text>
        <div style={{ flex: 1 }} />
        <Text type="secondary" style={{ marginRight: nswTokens.spacing.lg, fontSize: 14 }}>Status as 13:06 25/02/2026</Text>
        <Text style={{ cursor: 'pointer', fontSize: 14 }} onClick={() => { logout(); navigate('/login'); }}>
          Logout ({user})
        </Text>
      </Header>

      {/* Body */}
      <Layout style={{ flex: 1, overflow: 'hidden' }}>
        <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} width={240} collapsedWidth={48} theme="light"
          trigger={
            <div>
              <div style={{ padding: collapsed ? '8px 0' : '8px 16px', borderTop: '1px solid #f0f0f0', display: 'flex', flexDirection: 'column', gap: 4 }}>
                <Button size="small" block={!collapsed} icon={<SunOutlined />}
                  type={morningMode ? 'primary' : 'default'}
                  onClick={(e) => { e.stopPropagation(); const next = !morningMode; setMorningMode(next); sessionStorage.setItem('pi_morning', next ? '1' : '0'); window.dispatchEvent(new Event('pi_morning_toggle')); }}
                >{collapsed ? '' : morningMode ? 'Morning ON' : 'Morning'}</Button>
                <Button danger size="small" block={!collapsed} icon={<BugOutlined />}
                  type={testMode ? 'primary' : 'default'}
                  onClick={(e) => { e.stopPropagation(); const next = !testMode; setTestMode(next); sessionStorage.setItem('pi_test', next ? '1' : '0'); window.dispatchEvent(new Event('pi_test_toggle')); }}
                >{collapsed ? '' : testMode ? 'Test ON' : 'Test'}</Button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', padding: collapsed ? 0 : '0 16px', height: 40, cursor: 'pointer' }}>
                {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              </div>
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
  );
}
