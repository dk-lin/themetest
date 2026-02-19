import type { Meta, StoryObj } from '@storybook/react';
import { NswTable } from './NswTable';
import { StatusBadge } from './StatusBadge';
import { NswButton } from './NswButton';
import { Space } from 'antd';

interface PaymentRecord {
  key: string;
  prn: string;
  amount: number;
  status: 'success' | 'error' | 'pending' | 'warning';
  date: string;
  revenueType: string;
}

const meta: Meta<typeof NswTable<PaymentRecord>> = {
  title: 'NSW Components/Table',
  component: NswTable,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
NSW DDS styled Table with accessibility enhancements.

**Accessibility Features:**
- \`caption\` prop provides table description
- \`role="region"\` with \`aria-label\` for screen readers
- Supports keyboard navigation (built into Ant Design)
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswTable<PaymentRecord>>;

const sampleData: PaymentRecord[] = [
  { key: '1', prn: 'PRN-001234', amount: 1250.00, status: 'success', date: '2026-02-01', revenueType: 'Payroll Tax' },
  { key: '2', prn: 'PRN-001235', amount: 890.50, status: 'pending', date: '2026-02-01', revenueType: 'Land Tax' },
  { key: '3', prn: 'PRN-001236', amount: 2100.00, status: 'error', date: '2026-02-02', revenueType: 'Stamp Duty' },
  { key: '4', prn: 'PRN-001237', amount: 3200.00, status: 'success', date: '2026-02-02', revenueType: 'Payroll Tax' },
  { key: '5', prn: 'PRN-001238', amount: 1800.00, status: 'warning', date: '2026-02-03', revenueType: 'Fines' },
];

const columns = [
  {
    title: 'PRN',
    dataIndex: 'prn',
    key: 'prn',
    sorter: (a: PaymentRecord, b: PaymentRecord) => a.prn.localeCompare(b.prn),
  },
  {
    title: 'Revenue Type',
    dataIndex: 'revenueType',
    key: 'revenueType',
    filters: [
      { text: 'Payroll Tax', value: 'Payroll Tax' },
      { text: 'Land Tax', value: 'Land Tax' },
      { text: 'Stamp Duty', value: 'Stamp Duty' },
      { text: 'Fines', value: 'Fines' },
    ],
    onFilter: (value: any, record: PaymentRecord) => record.revenueType === value,
  },
  {
    title: 'Amount',
    dataIndex: 'amount',
    key: 'amount',
    align: 'right' as const,
    sorter: (a: PaymentRecord, b: PaymentRecord) => a.amount - b.amount,
    render: (amount: number) => `$${amount.toFixed(2)}`,
  },
  {
    title: 'Date',
    dataIndex: 'date',
    key: 'date',
    sorter: (a: PaymentRecord, b: PaymentRecord) => a.date.localeCompare(b.date),
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    render: (status: PaymentRecord['status']) => {
      const labels: Record<string, string> = {
        success: 'Completed',
        error: 'Failed',
        pending: 'Pending',
        warning: 'Needs Review',
      };
      return <StatusBadge type={status}>{labels[status]}</StatusBadge>;
    },
  },
  {
    title: 'Actions',
    key: 'actions',
    render: () => (
      <Space>
        <NswButton variant="ghost" size="small">View</NswButton>
        <NswButton variant="ghost" size="small">Edit</NswButton>
      </Space>
    ),
  },
];

export const Default: Story = {
  args: {
    caption: 'Payment Transactions',
    columns: columns,
    dataSource: sampleData,
    pagination: { pageSize: 5 },
  },
};

export const WithRowSelection: Story = {
  args: {
    caption: 'Select Payments',
    columns: columns.slice(0, 5),
    dataSource: sampleData,
    rowSelection: {
      type: 'checkbox',
      onChange: (keys) => console.log('Selected:', keys),
    },
    pagination: false,
  },
};

export const Compact: Story = {
  args: {
    caption: 'Compact Table',
    columns: columns.slice(0, 4),
    dataSource: sampleData.slice(0, 3),
    size: 'small',
    pagination: false,
  },
};

export const Bordered: Story = {
  args: {
    caption: 'Bordered Table',
    columns: columns.slice(0, 5),
    dataSource: sampleData,
    bordered: true,
    pagination: false,
  },
};

export const Loading: Story = {
  args: {
    caption: 'Loading State',
    columns: columns,
    dataSource: [],
    loading: true,
  },
};

export const Empty: Story = {
  args: {
    caption: 'No Results',
    columns: columns,
    dataSource: [],
  },
};

export const WithPagination: Story = {
  args: {
    caption: 'Paginated Results',
    columns: columns,
    dataSource: [...sampleData, ...sampleData, ...sampleData],
    pagination: {
      pageSize: 5,
      showSizeChanger: true,
      showTotal: (total) => `Total ${total} records`,
    },
  },
};
