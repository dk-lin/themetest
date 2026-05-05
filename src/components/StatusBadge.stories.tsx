import type { Meta, StoryObj } from '@storybook/react';
import { StatusBadge } from './StatusBadge';

const meta: Meta<typeof StatusBadge> = {
  title: 'NSW Components/StatusBadge',
  component: StatusBadge,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['success', 'error', 'warning', 'info', 'neutral'] },
    children: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof StatusBadge>;

export const Success: Story = { args: { type: 'success', children: 'Completed' } };
export const Error: Story = { args: { type: 'error', children: 'Failed' } };
export const Warning: Story = { args: { type: 'warning', children: 'Missing' } };
export const Info: Story = { args: { type: 'info', children: 'Processing' } };
export const Neutral: Story = { args: { type: 'neutral', children: 'Inactive' } };

export const AllStatuses: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <StatusBadge type="success">Imported</StatusBadge>
      <StatusBadge type="success">Exported</StatusBadge>
      <StatusBadge type="error">Error</StatusBadge>
      <StatusBadge type="warning">Missing</StatusBadge>
      <StatusBadge type="info">Ready to export</StatusBadge>
      <StatusBadge type="neutral">Pending</StatusBadge>
    </div>
  ),
};

export const Compact: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <StatusBadge type="success" compact>Imported</StatusBadge>
      <StatusBadge type="success" compact>Exported</StatusBadge>
      <StatusBadge type="error" compact>Error</StatusBadge>
      <StatusBadge type="warning" compact>Missing</StatusBadge>
      <StatusBadge type="info" compact>Ready to export</StatusBadge>
      <StatusBadge type="neutral" compact>Pending</StatusBadge>
    </div>
  ),
};
