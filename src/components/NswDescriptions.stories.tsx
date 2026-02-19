import type { Meta, StoryObj } from '@storybook/react';
import { NswDescriptions } from './NswDescriptions';
import { StatusBadge } from './StatusBadge';

const meta: Meta<typeof NswDescriptions> = {
  title: 'NSW Components/Descriptions',
  component: NswDescriptions,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswDescriptions>;

export const Default: Story = {
  args: {
    title: 'Transaction Details',
    items: [
      { key: '1', label: 'PRN', children: 'PRN-001234' },
      { key: '2', label: 'Amount', children: '$1,250.00' },
      { key: '3', label: 'Date', children: '2026-02-01' },
      { key: '4', label: 'Status', children: <StatusBadge type="success">Completed</StatusBadge> },
    ],
  },
};

export const Bordered: Story = {
  args: {
    title: 'Payment Information',
    bordered: true,
    items: [
      { key: '1', label: 'Payer Name', children: 'John Smith' },
      { key: '2', label: 'Account', children: 'ACC-789456' },
      { key: '3', label: 'Revenue Type', children: 'Payroll Tax' },
      { key: '4', label: 'Period', children: 'January 2026' },
      { key: '5', label: 'Amount', children: '$1,250.00' },
      { key: '6', label: 'Status', children: <StatusBadge type="success">Paid</StatusBadge> },
    ],
  },
};

export const Vertical: Story = {
  args: {
    title: 'File Details',
    layout: 'vertical',
    items: [
      { key: '1', label: 'Filename', children: 'CAF_20260201.csv' },
      { key: '2', label: 'Size', children: '2.4 MB' },
      { key: '3', label: 'Records', children: '1,234' },
      { key: '4', label: 'Uploaded', children: '2026-02-01 09:15:00' },
    ],
  },
};

export const MultiColumn: Story = {
  args: {
    title: 'Full Transaction Record',
    bordered: true,
    column: 2,
    items: [
      { key: '1', label: 'PRN', children: 'PRN-001234' },
      { key: '2', label: 'Amount', children: '$1,250.00' },
      { key: '3', label: 'Payer', children: 'John Smith' },
      { key: '4', label: 'Account', children: 'ACC-789456' },
      { key: '5', label: 'Revenue Type', children: 'Payroll Tax' },
      { key: '6', label: 'Period', children: 'January 2026' },
      { key: '7', label: 'Created', children: '2026-02-01 09:00:00' },
      { key: '8', label: 'Status', children: <StatusBadge type="success">Completed</StatusBadge> },
    ],
  },
};
