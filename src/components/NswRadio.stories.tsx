import type { Meta, StoryObj } from '@storybook/react';
import { NswRadio, NswRadioGroup } from './NswRadio';
import { Space } from 'antd';

const meta: Meta<typeof NswRadioGroup> = {
  title: 'NSW Components/Radio',
  component: NswRadioGroup,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswRadioGroup>;

export const Default: Story = {
  args: {
    label: 'Payment method',
    options: [
      { label: 'Credit Card', value: 'card' },
      { label: 'Bank Transfer', value: 'bank' },
      { label: 'BPAY', value: 'bpay' },
    ],
    defaultValue: 'card',
  },
};

export const Vertical: Story = {
  render: () => (
    <NswRadioGroup
      label="Select frequency"
      options={[
        { label: 'Daily', value: 'daily' },
        { label: 'Weekly', value: 'weekly' },
        { label: 'Monthly', value: 'monthly' },
      ]}
      optionType="default"
      style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
    />
  ),
};

export const ButtonStyle: Story = {
  args: {
    label: 'View mode',
    options: [
      { label: 'List', value: 'list' },
      { label: 'Grid', value: 'grid' },
      { label: 'Table', value: 'table' },
    ],
    optionType: 'button',
    defaultValue: 'list',
  },
};

export const WithError: Story = {
  args: {
    label: 'Required selection',
    options: [
      { label: 'Yes', value: 'yes' },
      { label: 'No', value: 'no' },
    ],
    error: 'Please make a selection',
  },
};
