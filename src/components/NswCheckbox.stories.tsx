import type { Meta, StoryObj } from '@storybook/react';
import { NswCheckbox, NswCheckboxGroup } from './NswCheckbox';

const meta: Meta<typeof NswCheckbox> = {
  title: 'NSW Components/Checkbox',
  component: NswCheckbox,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswCheckbox>;

export const Default: Story = {
  args: { label: 'I agree to the terms' },
};

export const Checked: Story = {
  args: { label: 'Selected option', defaultChecked: true },
};

export const Disabled: Story = {
  args: { label: 'Disabled option', disabled: true },
};

export const Group: StoryObj<typeof NswCheckboxGroup> = {
  render: () => (
    <NswCheckboxGroup
      label="Select revenue types"
      options={[
        { label: 'Payroll Tax', value: 'payroll' },
        { label: 'Land Tax', value: 'land' },
        { label: 'Stamp Duty', value: 'stamp' },
      ]}
      defaultValue={['payroll']}
    />
  ),
};

export const GroupWithError: StoryObj<typeof NswCheckboxGroup> = {
  render: () => (
    <NswCheckboxGroup
      label="Select at least one"
      options={[
        { label: 'Option A', value: 'a' },
        { label: 'Option B', value: 'b' },
      ]}
      error="Please select at least one option"
    />
  ),
};
