import type { Meta, StoryObj } from '@storybook/react';
import { NswCard } from './NswCard';
import { NswButton } from './NswButton';
import { SettingOutlined, EditOutlined, EllipsisOutlined } from '@ant-design/icons';

const meta: Meta<typeof NswCard> = {
  title: 'NSW Components/Card',
  component: NswCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswCard>;

export const Default: Story = {
  args: {
    title: 'Card Title',
    children: 'Card content goes here. This is a basic card component.',
    style: { width: 300 },
  },
};

export const WithExtra: Story = {
  args: {
    title: 'Transaction Summary',
    extra: <a href="#">View All</a>,
    children: 'Summary content here.',
    style: { width: 300 },
  },
};

export const WithActions: Story = {
  args: {
    title: 'Payment Details',
    actions: [
      <SettingOutlined key="setting" />,
      <EditOutlined key="edit" />,
      <EllipsisOutlined key="ellipsis" />,
    ],
    children: 'PRN: PRN-001234\nAmount: $1,250.00',
    style: { width: 300 },
  },
};

export const Loading: Story = {
  args: {
    title: 'Loading Card',
    loading: true,
    style: { width: 300 },
  },
};

export const Bordered: Story = {
  args: {
    title: 'Bordered Card',
    bordered: true,
    children: 'This card has a border.',
    style: { width: 300 },
  },
};

export const NoBorder: Story = {
  args: {
    title: 'No Border',
    bordered: false,
    children: 'This card has no border.',
    style: { width: 300, background: '#f5f5f5' },
  },
};

export const Hoverable: Story = {
  args: {
    title: 'Hoverable Card',
    hoverable: true,
    children: 'Hover over this card to see the effect.',
    style: { width: 300 },
  },
};

export const Grid: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
      <NswCard title="Payroll Tax" hoverable>Total: $125,000</NswCard>
      <NswCard title="Land Tax" hoverable>Total: $89,500</NswCard>
      <NswCard title="Stamp Duty" hoverable>Total: $210,000</NswCard>
    </div>
  ),
};
