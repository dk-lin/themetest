import type { Meta, StoryObj } from '@storybook/react';
import { NswInputNumber } from './NswInputNumber';

const meta: Meta<typeof NswInputNumber> = {
  title: 'NSW Components/InputNumber',
  component: NswInputNumber,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswInputNumber>;

export const Default: Story = {
  args: { placeholder: 'Enter quantity' },
};

export const Currency: Story = {
  args: { prefix: '$', precision: 2, min: 0, placeholder: '0.00' },
};

export const Percentage: Story = {
  args: { suffix: '%', min: 0, max: 100, precision: 2 },
};

export const WithMinMax: Story = {
  args: { min: 18, max: 120 },
};

export const Disabled: Story = {
  args: { value: 100, disabled: true },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 300 }}>
      <NswInputNumber placeholder="Enter number" />
      <NswInputNumber prefix="$" precision={2} />
      <NswInputNumber suffix="%" min={0} max={100} />
      <NswInputNumber min={1} max={10} />
    </div>
  ),
};
