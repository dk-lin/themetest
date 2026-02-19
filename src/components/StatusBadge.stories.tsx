import type { Meta, StoryObj } from '@storybook/react';
import { StatusBadge } from './StatusBadge';

const meta: Meta<typeof StatusBadge> = {
  title: 'NSW Components/StatusBadge',
  component: StatusBadge,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['success', 'error', 'warning', 'info', 'pending'] },
    children: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof StatusBadge>;

export const Success: Story = { args: { type: 'success', children: 'Completed' } };
export const Error: Story = { args: { type: 'error', children: 'Failed' } };
export const Warning: Story = { args: { type: 'warning', children: 'Needs Review' } };
export const Info: Story = { args: { type: 'info', children: 'Processing' } };
export const Pending: Story = { args: { type: 'pending', children: 'Awaiting' } };

export const AllStatuses: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <StatusBadge type="success">Completed</StatusBadge>
      <StatusBadge type="error">Failed</StatusBadge>
      <StatusBadge type="warning">Needs Review</StatusBadge>
      <StatusBadge type="info">Processing</StatusBadge>
      <StatusBadge type="pending">Awaiting</StatusBadge>
    </div>
  ),
};
