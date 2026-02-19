import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { 
  HomeOutlined, 
  DollarOutlined, 
  FileOutlined, 
  SettingOutlined,
  UserOutlined,
  TeamOutlined,
  BarChartOutlined,
} from '@ant-design/icons';
import { NswMenu } from './NswMenu';
import type { MenuProps } from 'antd';

const meta: Meta<typeof NswMenu> = {
  title: 'Navigation/Menu',
  component: NswMenu,
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'select',
      options: ['horizontal', 'vertical', 'inline'],
    },
    theme: {
      control: 'radio',
      options: ['light', 'dark'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswMenu>;

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
  {
    key: 'home',
    icon: <HomeOutlined />,
    label: 'Home',
  },
  {
    key: 'payments',
    icon: <DollarOutlined />,
    label: 'Payments',
    children: [
      { key: 'payments-summary', label: 'Summary' },
      { key: 'payments-pending', label: 'Pending' },
      { key: 'payments-completed', label: 'Completed' },
    ],
  },
  {
    key: 'files',
    icon: <FileOutlined />,
    label: 'Files',
    children: [
      { key: 'files-import', label: 'Import' },
      { key: 'files-export', label: 'Export' },
    ],
  },
  {
    key: 'reports',
    icon: <BarChartOutlined />,
    label: 'Reports',
  },
  {
    key: 'settings',
    icon: <SettingOutlined />,
    label: 'Settings',
  },
];

export const Horizontal: Story = {
  args: {
    'aria-label': 'Main navigation',
    mode: 'horizontal',
    items,
    defaultSelectedKeys: ['home'],
  },
};

export const Vertical: Story = {
  args: {
    'aria-label': 'Side navigation',
    mode: 'vertical',
    items,
    defaultSelectedKeys: ['home'],
    style: { width: 256 },
  },
};

export const Inline: Story = {
  args: {
    'aria-label': 'Sidebar navigation',
    mode: 'inline',
    items,
    defaultSelectedKeys: ['payments-summary'],
    defaultOpenKeys: ['payments'],
    style: { width: 256 },
  },
};

export const DarkTheme: Story = {
  args: {
    'aria-label': 'Dark navigation',
    mode: 'inline',
    theme: 'dark',
    items,
    defaultSelectedKeys: ['home'],
    style: { width: 256 },
  },
};

export const Collapsible: Story = {
  render: () => {
    const [collapsed, setCollapsed] = useState(false);
    
    return (
      <div>
        <button 
          onClick={() => setCollapsed(!collapsed)}
          style={{ marginBottom: 16 }}
        >
          {collapsed ? 'Expand' : 'Collapse'}
        </button>
        <NswMenu
          aria-label="Collapsible navigation"
          mode="inline"
          inlineCollapsed={collapsed}
          items={items}
          defaultSelectedKeys={['home']}
          style={{ width: collapsed ? 80 : 256 }}
        />
      </div>
    );
  },
};

const adminItems: MenuItem[] = [
  {
    key: 'users',
    icon: <UserOutlined />,
    label: 'Users',
    children: [
      { key: 'users-list', label: 'All Users' },
      { key: 'users-add', label: 'Add User' },
    ],
  },
  {
    key: 'teams',
    icon: <TeamOutlined />,
    label: 'Teams',
    children: [
      { key: 'teams-list', label: 'All Teams' },
      { key: 'teams-add', label: 'Add Team' },
    ],
  },
  { type: 'divider' },
  {
    key: 'settings',
    icon: <SettingOutlined />,
    label: 'Settings',
  },
];

export const WithDivider: Story = {
  args: {
    'aria-label': 'Admin navigation',
    mode: 'inline',
    items: adminItems,
    style: { width: 256 },
  },
};
