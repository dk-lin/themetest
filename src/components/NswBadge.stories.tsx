import type { Meta, StoryObj } from '@storybook/react-vite';
import { ClockCircleOutlined, NotificationOutlined } from '@ant-design/icons';
import { NswBadge } from './NswBadge';
import { NswAvatar } from './NswAvatar';
import { nswTokens } from '../theme';

const meta: Meta<typeof NswBadge> = {
  title: 'Data Display/Badge',
  component: NswBadge,
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      options: ['success', 'processing', 'error', 'warning', 'default'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswBadge>;

export const Default: Story = {
  args: {
    count: 5,
    children: <NswAvatar alt="User" shape="square" />,
  },
};

export const WithOverflow: Story = {
  args: {
    count: 100,
    overflowCount: 99,
    children: <NswAvatar alt="User" shape="square" />,
  },
};

export const Dot: Story = {
  args: {
    dot: true,
    children: <NotificationOutlined style={{ fontSize: 24 }} />,
  },
};

export const StatusIndicators: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      <NswBadge status="success" text="Success" />
      <NswBadge status="processing" text="Processing" />
      <NswBadge status="error" text="Error" />
      <NswBadge status="warning" text="Warning" />
      <NswBadge status="default" text="Default" />
    </div>
  ),
};

export const CustomColors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <NswBadge count={5} color={nswTokens.brand.dark}>
        <NswAvatar alt="User 1" shape="square" />
      </NswBadge>
      <NswBadge count={5} color={nswTokens.brand.supplementary}>
        <NswAvatar alt="User 2" shape="square" />
      </NswBadge>
      <NswBadge count={5} color={nswTokens.brand.accent}>
        <NswAvatar alt="User 3" shape="square" />
      </NswBadge>
    </div>
  ),
};

export const Ribbon: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      <NswBadge.Ribbon text="New" color={nswTokens.brand.dark}>
        <div style={{ width: 200, height: 100, background: nswTokens.grey['04'], borderRadius: 4 }} />
      </NswBadge.Ribbon>
      <NswBadge.Ribbon text="Featured" color={nswTokens.brand.accent}>
        <div style={{ width: 200, height: 100, background: nswTokens.grey['04'], borderRadius: 4 }} />
      </NswBadge.Ribbon>
    </div>
  ),
};
