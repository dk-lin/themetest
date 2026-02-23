import type { Meta, StoryObj } from '@storybook/react-vite';
import { 
  DownOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  CopyOutlined,
  ExportOutlined,
  MoreOutlined,
} from '@ant-design/icons';
import { NswDropdown } from './NswDropdown';
import { NswButton } from './NswButton';
import type { MenuProps } from 'antd';

const meta: Meta<typeof NswDropdown> = {
  title: 'Navigation/Dropdown',
  component: NswDropdown,
  tags: ['autodocs'],
  argTypes: {
    trigger: {
      control: 'select',
      options: [['click'], ['hover'], ['contextMenu']],
    },
    placement: {
      control: 'select',
      options: ['bottomLeft', 'bottomCenter', 'bottomRight', 'topLeft', 'topCenter', 'topRight'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswDropdown>;

const items: MenuProps['items'] = [
  {
    key: '1',
    label: 'Edit',
    icon: <EditOutlined />,
  },
  {
    key: '2',
    label: 'Duplicate',
    icon: <CopyOutlined />,
  },
  {
    key: '3',
    label: 'Export',
    icon: <ExportOutlined />,
  },
  { type: 'divider' },
  {
    key: '4',
    label: 'Delete',
    icon: <DeleteOutlined />,
    danger: true,
  },
];

export const Default: Story = {
  args: {
    'aria-label': 'Actions menu',
    buttonText: 'Actions',
    menu: { items },
  },
};

export const ClickTrigger: Story = {
  args: {
    'aria-label': 'Click menu',
    buttonText: 'Click Me',
    menu: { items },
    trigger: ['click'],
  },
};

export const HoverTrigger: Story = {
  args: {
    'aria-label': 'Hover menu',
    buttonText: 'Hover Me',
    menu: { items },
    trigger: ['hover'],
  },
};

export const CustomTrigger: Story = {
  render: () => (
    <NswDropdown menu={{ items }} trigger={['click']}>
      <NswButton variant="primary" aria-label="Open menu">
        Custom Button <DownOutlined />
      </NswButton>
    </NswDropdown>
  ),
};

export const IconTrigger: Story = {
  render: () => (
    <NswDropdown menu={{ items }} trigger={['click']}>
      <NswButton 
        variant="secondary" 
        aria-label="More actions"
        icon={<MoreOutlined />}
      />
    </NswDropdown>
  ),
};

export const Placements: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <NswDropdown menu={{ items }} placement="bottomLeft" buttonText="Bottom Left" />
      <NswDropdown menu={{ items }} placement="bottomCenter" buttonText="Bottom Center" />
      <NswDropdown menu={{ items }} placement="bottomRight" buttonText="Bottom Right" />
    </div>
  ),
};

const nestedItems: MenuProps['items'] = [
  {
    key: '1',
    label: 'Payment Actions',
    children: [
      { key: '1-1', label: 'Allocate' },
      { key: '1-2', label: 'Suspend' },
      { key: '1-3', label: 'Void' },
    ],
  },
  {
    key: '2',
    label: 'Export',
    children: [
      { key: '2-1', label: 'Export to CSV' },
      { key: '2-2', label: 'Export to PDF' },
      { key: '2-3', label: 'Export to MARS' },
    ],
  },
];

export const NestedMenu: Story = {
  args: {
    'aria-label': 'Nested menu',
    buttonText: 'Nested Actions',
    menu: { items: nestedItems },
  },
};

export const DropdownButton: Story = {
  render: () => (
    <NswDropdown.Button menu={{ items }} onClick={() => alert('Primary action clicked')}>
      Primary Action
    </NswDropdown.Button>
  ),
};
