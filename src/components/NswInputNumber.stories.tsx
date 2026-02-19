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
  args: { label: 'Quantity', placeholder: 'Enter quantity' },
};

export const Currency: Story = {
  args: { label: 'Amount', prefix: '$', precision: 2, min: 0, placeholder: '0.00' },
};

export const Percentage: Story = {
  args: { label: 'Tax Rate', suffix: '%', min: 0, max: 100, precision: 2 },
};

export const WithMinMax: Story = {
  args: { label: 'Age', min: 18, max: 120, helperText: 'Must be between 18 and 120' },
};

export const WithError: Story = {
  args: { label: 'Amount', prefix: '$', error: 'Amount must be greater than 0' },
};

export const Disabled: Story = {
  args: { label: 'Fixed value', value: 100, disabled: true },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 300 }}>
      <NswInputNumber label="Basic" placeholder="Enter number" />
      <NswInputNumber label="Currency" prefix="$" precision={2} />
      <NswInputNumber label="Percentage" suffix="%" min={0} max={100} />
      <NswInputNumber label="With bounds" min={1} max={10} helperText="1-10 only" />
    </div>
  ),
};
