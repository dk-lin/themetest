import type { Meta, StoryObj } from '@storybook/react-vite';
import type { DefaultOptionType } from 'antd/es/cascader';
import { NswCascader } from './NswCascader';

const meta: Meta<typeof NswCascader> = {
  title: 'Form/Cascader',
  component: NswCascader,
  tags: ['autodocs'],
  argTypes: {
    multiple: {
      control: 'boolean',
    },
    showSearch: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswCascader>;

const options = [
  {
    value: 'nsw',
    label: 'New South Wales',
    children: [
      {
        value: 'sydney',
        label: 'Sydney',
        children: [
          { value: 'cbd', label: 'CBD' },
          { value: 'parramatta', label: 'Parramatta' },
          { value: 'north-sydney', label: 'North Sydney' },
        ],
      },
      {
        value: 'newcastle',
        label: 'Newcastle',
        children: [
          { value: 'newcastle-cbd', label: 'Newcastle CBD' },
          { value: 'charlestown', label: 'Charlestown' },
        ],
      },
    ],
  },
  {
    value: 'vic',
    label: 'Victoria',
    children: [
      {
        value: 'melbourne',
        label: 'Melbourne',
        children: [
          { value: 'melbourne-cbd', label: 'Melbourne CBD' },
          { value: 'st-kilda', label: 'St Kilda' },
        ],
      },
    ],
  },
];

export const Default: Story = {
  args: {
    label: 'Select Location',
    placeholder: 'Please select',
    options,
  },
};

export const WithHelpText: Story = {
  args: {
    label: 'Office Location',
    helpText: 'Select the office location for this transaction',
    placeholder: 'Select location',
    options,
  },
};

export const WithError: Story = {
  args: {
    label: 'Office Location',
    error: 'Please select a location',
    placeholder: 'Select location',
    options,
  },
};

export const Searchable: Story = {
  args: {
    label: 'Search Location',
    placeholder: 'Search and select',
    options,
    showSearch: {
      filter: (inputValue: string, path: DefaultOptionType[]) =>
        path.some(
          (option) =>
            String(option.label ?? '').toLowerCase().indexOf(inputValue.toLowerCase()) > -1
        ),
    },
  },
};

export const Multiple: Story = {
  args: {
    label: 'Select Locations',
    placeholder: 'Select multiple locations',
    options,
    multiple: true,
    maxTagCount: 'responsive',
  },
};

export const ChangeOnSelect: Story = {
  args: {
    label: 'Select Any Level',
    helpText: 'You can select at any level of the hierarchy',
    placeholder: 'Select location',
    options,
    changeOnSelect: true,
  },
};
