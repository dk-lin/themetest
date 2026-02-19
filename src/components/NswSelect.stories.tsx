import type { Meta, StoryObj } from '@storybook/react';
import { NswSelect } from './NswSelect';

const meta: Meta<typeof NswSelect> = {
  title: 'NSW Components/Select',
  component: NswSelect,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    multiple: { control: 'boolean' },
    searchable: { control: 'boolean' },
    error: { control: 'text' },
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
  args: { label: 'Revenue Type', placeholder: 'Select...', options },
};

export const Multiple: Story = {
  args: { label: 'Revenue Types', placeholder: 'Select multiple...', options, multiple: true },
};

export const Searchable: Story = {
  args: { label: 'Revenue Type', placeholder: 'Search...', options, searchable: true },
};

export const WithError: Story = {
  args: { label: 'Revenue Type', placeholder: 'Select...', options, error: 'Required field' },
};
