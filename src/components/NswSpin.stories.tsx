import type { Meta, StoryObj } from '@storybook/react';
import { NswSpin } from './NswSpin';

const meta: Meta<typeof NswSpin> = {
  title: 'NSW Components/Spin',
  component: NswSpin,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswSpin>;

export const Default: Story = {
  args: {},
};

export const Small: Story = {
  args: { size: 'small' },
};

export const Large: Story = {
  args: { size: 'large' },
};

export const WithLabel: Story = {
  args: { label: 'Processing payment...' },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
      <NswSpin size="small" />
      <NswSpin />
      <NswSpin size="large" />
    </div>
  ),
};

export const WithContent: Story = {
  render: () => (
    <NswSpin label="Loading data...">
      <div style={{ padding: 50, background: '#f5f5f5', borderRadius: 4 }}>
        Content will appear here when loaded
      </div>
    </NswSpin>
  ),
};
