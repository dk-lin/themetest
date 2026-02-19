import type { Meta, StoryObj } from '@storybook/react-vite';
import { NswTreeSelect } from './NswTreeSelect';

const meta: Meta<typeof NswTreeSelect> = {
  title: 'Form/TreeSelect',
  component: NswTreeSelect,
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
type Story = StoryObj<typeof NswTreeSelect>;

const treeData = [
  {
    value: 'revenue',
    title: 'Revenue NSW',
    children: [
      {
        value: 'land-tax',
        title: 'Land Tax',
        children: [
          { value: 'lt-residential', title: 'Residential' },
          { value: 'lt-commercial', title: 'Commercial' },
        ],
      },
      {
        value: 'payroll-tax',
        title: 'Payroll Tax',
        children: [
          { value: 'pt-monthly', title: 'Monthly Returns' },
          { value: 'pt-annual', title: 'Annual Returns' },
        ],
      },
    ],
  },
  {
    value: 'fines',
    title: 'Fines',
    children: [
      { value: 'traffic', title: 'Traffic Fines' },
      { value: 'parking', title: 'Parking Fines' },
    ],
  },
];

export const Default: Story = {
  args: {
    label: 'Select Category',
    placeholder: 'Please select',
    treeData,
    treeDefaultExpandAll: true,
  },
};

export const WithHelpText: Story = {
  args: {
    label: 'Payment Category',
    helpText: 'Select the category for this payment allocation',
    placeholder: 'Select a category',
    treeData,
    treeDefaultExpandAll: true,
  },
};

export const WithError: Story = {
  args: {
    label: 'Payment Category',
    error: 'Please select a category',
    placeholder: 'Select a category',
    treeData,
    treeDefaultExpandAll: true,
  },
};

export const Multiple: Story = {
  args: {
    label: 'Select Categories',
    placeholder: 'Select multiple categories',
    treeData,
    multiple: true,
    treeCheckable: true,
    showCheckedStrategy: 'SHOW_PARENT',
    treeDefaultExpandAll: true,
  },
};

export const Searchable: Story = {
  args: {
    label: 'Search Categories',
    placeholder: 'Search and select',
    treeData,
    showSearch: true,
    treeDefaultExpandAll: true,
    filterTreeNode: (input, node) => 
      (node?.title as string)?.toLowerCase().includes(input.toLowerCase()),
  },
};
