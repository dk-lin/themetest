import type { Meta, StoryObj } from '@storybook/react';
import { NswProgress } from './NswProgress';

const meta: Meta<typeof NswProgress> = {
  title: 'NSW Components/Progress',
  component: NswProgress,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswProgress>;

export const Default: Story = {
  args: { percent: 30 },
};

export const WithLabel: Story = {
  args: { label: 'Upload progress', percent: 65 },
};

export const Success: Story = {
  args: { label: 'Complete', percent: 100, status: 'success' },
};

export const Error: Story = {
  args: { label: 'Failed', percent: 70, status: 'exception' },
};

export const Active: Story = {
  args: { label: 'Processing', percent: 50, status: 'active' },
};

export const Circle: Story = {
  args: { type: 'circle', percent: 75 },
};

export const Dashboard: Story = {
  args: { type: 'dashboard', percent: 80 },
};

export const AllTypes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <NswProgress label="Line progress" percent={60} />
      <div style={{ display: 'flex', gap: 24 }}>
        <NswProgress type="circle" percent={75} />
        <NswProgress type="circle" percent={100} status="success" />
        <NswProgress type="circle" percent={70} status="exception" />
        <NswProgress type="dashboard" percent={80} />
      </div>
    </div>
  ),
};
