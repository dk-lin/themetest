import type { Meta, StoryObj } from '@storybook/react';
import { NswStatistic } from './NswStatistic';
import { NswCard } from './NswCard';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';

const meta: Meta<typeof NswStatistic> = {
  title: 'NSW Components/Statistic',
  component: NswStatistic,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswStatistic>;

export const Default: Story = {
  args: { title: 'Total Transactions', value: 1128 },
};

export const Currency: Story = {
  args: { title: 'Revenue', value: 93128.45, prefix: '$', precision: 2 },
};

export const Percentage: Story = {
  args: { title: 'Success Rate', value: 98.5, suffix: '%', precision: 1 },
};

export const WithTrend: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 32 }}>
      <NswStatistic
        title="Growth"
        value={11.28}
        precision={2}
        valueStyle={{ color: '#008A07' }}
        prefix={<ArrowUpOutlined />}
        suffix="%"
      />
      <NswStatistic
        title="Decline"
        value={9.3}
        precision={2}
        valueStyle={{ color: '#B81237' }}
        prefix={<ArrowDownOutlined />}
        suffix="%"
      />
    </div>
  ),
};

export const InCards: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
      <NswCard><NswStatistic title="Pending" value={12} /></NswCard>
      <NswCard><NswStatistic title="Processing" value={45} /></NswCard>
      <NswCard><NswStatistic title="Completed" value={128} /></NswCard>
      <NswCard><NswStatistic title="Failed" value={3} valueStyle={{ color: '#B81237' }} /></NswCard>
    </div>
  ),
};

export const Countdown: Story = {
  render: () => (
    <NswStatistic.Countdown
      title="Payment Due"
      value={Date.now() + 1000 * 60 * 60 * 24 * 2}
      format="D [days] H:mm:ss"
    />
  ),
};
