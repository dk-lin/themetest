import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { 
  MenuFoldOutlined, 
  MenuUnfoldOutlined,
  HomeOutlined,
  DollarOutlined,
  FileOutlined,
} from '@ant-design/icons';
import { NswLayout } from './NswLayout';
import { NswMenu } from './NswMenu';
import { NswButton } from './NswButton';
import { NswBreadcrumb } from './NswBreadcrumb';
import { nswTokens } from '../theme';

const meta: Meta<typeof NswLayout> = {
  title: 'Layout/Layout',
  component: NswLayout,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswLayout>;

const headerStyle: React.CSSProperties = {
  background: nswTokens.brand.dark,
  color: nswTokens.grey.white,
  padding: '0 24px',
  display: 'flex',
  alignItems: 'center',
};

const contentStyle: React.CSSProperties = {
  padding: 24,
  minHeight: 280,
  background: nswTokens.grey.white,
};

const footerStyle: React.CSSProperties = {
  textAlign: 'center',
  background: nswTokens.grey['04'],
};

const siderStyle: React.CSSProperties = {
  background: nswTokens.grey.white,
};

export const Basic: Story = {
  render: () => (
    <NswLayout>
      <NswLayout.Header style={headerStyle}>
        <div style={{ color: 'white', fontSize: 18, fontWeight: 600 }}>
          Payments Integrator
        </div>
      </NswLayout.Header>
      <NswLayout.Content style={contentStyle}>
        <p>Main content area</p>
      </NswLayout.Content>
      <NswLayout.Footer style={footerStyle}>
        © 2026 Revenue NSW
      </NswLayout.Footer>
    </NswLayout>
  ),
};

export const WithSider: Story = {
  render: () => (
    <NswLayout style={{ minHeight: 400 }}>
      <NswLayout.Sider style={siderStyle} width={200}>
        <NswMenu
          aria-label="Side navigation"
          mode="inline"
          defaultSelectedKeys={['1']}
          style={{ height: '100%', borderRight: 0 }}
          items={[
            { key: '1', icon: <HomeOutlined />, label: 'Home' },
            { key: '2', icon: <DollarOutlined />, label: 'Payments' },
            { key: '3', icon: <FileOutlined />, label: 'Files' },
          ]}
        />
      </NswLayout.Sider>
      <NswLayout>
        <NswLayout.Header style={headerStyle}>
          <span style={{ color: 'white' }}>Header</span>
        </NswLayout.Header>
        <NswLayout.Content style={contentStyle}>
          Content
        </NswLayout.Content>
      </NswLayout>
    </NswLayout>
  ),
};

export const HeaderSiderContent: Story = {
  render: () => (
    <NswLayout style={{ minHeight: 400 }}>
      <NswLayout.Header style={headerStyle}>
        <div style={{ color: 'white', fontSize: 18, fontWeight: 600 }}>
          Payments Integrator
        </div>
      </NswLayout.Header>
      <NswLayout>
        <NswLayout.Sider style={siderStyle} width={200}>
          <NswMenu
            aria-label="Side navigation"
            mode="inline"
            defaultSelectedKeys={['1']}
            items={[
              { key: '1', icon: <HomeOutlined />, label: 'Dashboard' },
              { key: '2', icon: <DollarOutlined />, label: 'Payments' },
              { key: '3', icon: <FileOutlined />, label: 'Reports' },
            ]}
          />
        </NswLayout.Sider>
        <NswLayout.Content style={{ ...contentStyle, margin: 24 }}>
          <NswBreadcrumb
            aria-label="Page breadcrumb"
            items={[
              { title: 'Home' },
              { title: 'Payments' },
              { title: 'Summary' },
            ]}
          />
          <div style={{ marginTop: 16 }}>
            <h2>Payments Summary</h2>
            <p>Content goes here</p>
          </div>
        </NswLayout.Content>
      </NswLayout>
    </NswLayout>
  ),
};

export const CollapsibleSider: Story = {
  render: () => {
    const [collapsed, setCollapsed] = useState(false);
    
    return (
      <NswLayout style={{ minHeight: 400 }}>
        <NswLayout.Sider 
          style={siderStyle} 
          collapsible 
          collapsed={collapsed}
          onCollapse={setCollapsed}
          trigger={null}
        >
          <div style={{ height: 32, margin: 16, background: nswTokens.brand.dark, borderRadius: 4 }} />
          <NswMenu
            aria-label="Collapsible navigation"
            mode="inline"
            defaultSelectedKeys={['1']}
            items={[
              { key: '1', icon: <HomeOutlined />, label: 'Home' },
              { key: '2', icon: <DollarOutlined />, label: 'Payments' },
              { key: '3', icon: <FileOutlined />, label: 'Files' },
            ]}
          />
        </NswLayout.Sider>
        <NswLayout>
          <NswLayout.Header style={{ ...headerStyle, justifyContent: 'space-between' }}>
            <NswButton
              variant="outline"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{ color: 'white', borderColor: 'white' }}
            />
            <span style={{ color: 'white' }}>Payments Integrator</span>
          </NswLayout.Header>
          <NswLayout.Content style={contentStyle}>
            Content
          </NswLayout.Content>
        </NswLayout>
      </NswLayout>
    );
  },
};

export const ResponsiveSider: Story = {
  render: () => (
    <NswLayout style={{ minHeight: 400 }}>
      <NswLayout.Sider
        style={siderStyle}
        breakpoint="lg"
        collapsedWidth="0"
      >
        <div style={{ height: 32, margin: 16, background: nswTokens.brand.dark, borderRadius: 4 }} />
        <NswMenu
          aria-label="Responsive navigation"
          mode="inline"
          defaultSelectedKeys={['1']}
          items={[
            { key: '1', icon: <HomeOutlined />, label: 'Home' },
            { key: '2', icon: <DollarOutlined />, label: 'Payments' },
            { key: '3', icon: <FileOutlined />, label: 'Files' },
          ]}
        />
      </NswLayout.Sider>
      <NswLayout>
        <NswLayout.Header style={headerStyle}>
          <span style={{ color: 'white' }}>Responsive Layout</span>
        </NswLayout.Header>
        <NswLayout.Content style={contentStyle}>
          Resize the window to see the sidebar collapse
        </NswLayout.Content>
        <NswLayout.Footer style={footerStyle}>
          Footer
        </NswLayout.Footer>
      </NswLayout>
    </NswLayout>
  ),
};
