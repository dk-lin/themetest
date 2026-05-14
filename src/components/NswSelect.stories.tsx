import type { Meta, StoryObj } from '@storybook/react';
import { NswSelect } from './NswSelect';

const meta: Meta<typeof NswSelect> = {
  title: 'NSW Components/Select',
  component: NswSelect,
  tags: ['autodocs'],
  argTypes: {
    placeholder: { control: 'text' },
    mode: {
      control: 'select',
      options: ['multiple', 'tags'],
    },
    showSearch: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof NswSelect>;

const options = [
  { value: 'payroll', label: 'Payroll Tax' },
  { value: 'land', label: 'Land Tax' },
  { value: 'stamp', label: 'Stamp Duty' },
];

export const Default: Story = {
  args: { placeholder: 'Select...', options },
};

export const Multiple: Story = {
  args: { placeholder: 'Select multiple...', options, mode: 'multiple' },
};

export const Searchable: Story = {
  args: { placeholder: 'Search...', options, showSearch: true },
};

export const Disabled: Story = {
  args: { placeholder: 'Select...', options, disabled: true },
};
