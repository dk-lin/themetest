import type { Meta, StoryObj } from '@storybook/react';
import { NswProTable } from './NswProTable';
import type { ProColumns } from './NswProTable';
import { NswTag } from './NswTag';
import { NswButton } from './NswButton';
import { Space } from 'antd';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';

type PaymentRecord = {
  id: string;
  prn: string;
  revenueType: string;
  amount: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Failed' | 'Needs Review';
  allocatedTo?: string;
};

const mockData: PaymentRecord[] = [
  { id: '1', prn: 'PRN-001234', revenueType: 'Payroll Tax', amount: 1250.00, date: '2026-02-01', status: 'Completed', allocatedTo: 'A-12345' },
  { id: '2', prn: 'PRN-001235', revenueType: 'Land Tax', amount: 890.50, date: '2026-02-01', status: 'Pending' },
  { id: '3', prn: 'PRN-001236', revenueType: 'Stamp Duty', amount: 2100.00, date: '2026-02-02', status: 'Failed' },
  { id: '4', prn: 'PRN-001237', revenueType: 'Payroll Tax', amount: 3200.00, date: '2026-02-02', status: 'Completed', allocatedTo: 'A-12346' },
  { id: '5', prn: 'PRN-001238', revenueType: 'Fines', amount: 1800.00, date: '2026-03-03', status: 'Needs Review' },
  { id: '6', prn: 'PRN-001239', revenueType: 'Land Tax', amount: 4500.00, date: '2026-03-05', status: 'Completed', allocatedTo: 'A-12347' },
  { id: '7', prn: 'PRN-001240', revenueType: 'Stamp Duty', amount: 780.25, date: '2026-03-10', status: 'Pending' },
  { id: '8', prn: 'PRN-001241', revenueType: 'Payroll Tax', amount: 5600.00, date: '2026-03-12', status: 'Completed', allocatedTo: 'A-12348' },
];

const statusColorMap: Record<string, string> = {
  Completed: 'green',
  Pending: 'orange',
  Failed: 'red',
  'Needs Review': 'blue',
};

const columns: ProColumns<PaymentRecord>[] = [
  { title: 'PRN', dataIndex: 'prn', copyable: true, width: 140 },
  {
    title: 'Revenue Type',
    dataIndex: 'revenueType',
    filters: true,
    onFilter: true,
    valueEnum: {
      'Payroll Tax': { text: 'Payroll Tax' },
      'Land Tax': { text: 'Land Tax' },
      'Stamp Duty': { text: 'Stamp Duty' },
      Fines: { text: 'Fines' },
    },
  },
  {
    title: 'Amount',
    dataIndex: 'amount',
    sorter: (a, b) => a.amount - b.amount,
    render: (_, record) => `$${record.amount.toFixed(2)}`,
  },
  { title: 'Date', dataIndex: 'date', valueType: 'date', sorter: (a, b) => a.date.localeCompare(b.date) },
  {
    title: 'Status',
    dataIndex: 'status',
    render: (_, record) => <NswTag color={statusColorMap[record.status]}>{record.status}</NswTag>,
    filters: true,
    onFilter: true,
    valueEnum: {
      Completed: { text: 'Completed', status: 'Success' },
      Pending: { text: 'Pending', status: 'Warning' },
      Failed: { text: 'Failed', status: 'Error' },
      'Needs Review': { text: 'Needs Review', status: 'Processing' },
    },
  },
  {
    title: 'Actions',
    valueType: 'option',
    width: 160,
    render: () => (
      <Space>
        <NswButton variant="ghost" size="small">View</NswButton>
        <NswButton variant="ghost" size="small">Edit</NswButton>
      </Space>
    ),
  },
];

/** Styled header matching NswTable's h3 caption */
const TableHeader = ({ children }: { children: React.ReactNode }) => (
  <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{children}</h3>
);

/** Wrapper to provide English locale to all ProTable stories */
const EnglishProvider = ({ children }: { children: React.ReactNode }) => (
  <ProConfigProvider intl={enUSIntl}>{children}</ProConfigProvider>
);

const meta: Meta<typeof NswProTable> = {
  title: 'NSW Components/Table/ProTable',
  component: NswProTable,
  tags: ['autodocs'],
  decorators: [(Story) => <EnglishProvider><Story /></EnglishProvider>],
};

export default meta;
type Story = StoryObj<typeof NswProTable>;

export const Default: Story = {
  render: () => (
    <NswProTable<PaymentRecord>
      columns={columns}
      dataSource={mockData}
      rowKey="id"
      search={false}
      pagination={{ pageSize: 5 }}
      dateFormatter="string"
      headerTitle={<TableHeader>Payment Transactions</TableHeader>}
      toolBarRender={() => [
        <NswButton key="add" variant="primary">New Payment</NswButton>,
      ]}
    />
  ),
};

export const WithSearch: Story = {
  render: () => (
    <NswProTable<PaymentRecord>
      columns={columns}
      dataSource={mockData}
      rowKey="id"
      pagination={{ pageSize: 5 }}
      dateFormatter="string"
      headerTitle={<TableHeader>Searchable Payments</TableHeader>}
      search={{ labelWidth: 'auto' }}
      toolBarRender={() => [
        <NswButton key="export" variant="secondary">Export</NswButton>,
      ]}
    />
  ),
};

export const WithRowSelection: Story = {
  render: () => (
    <NswProTable<PaymentRecord>
      columns={columns}
      dataSource={mockData}
      rowKey="id"
      search={false}
      pagination={{ pageSize: 5 }}
      dateFormatter="string"
      headerTitle={<TableHeader>Select Payments</TableHeader>}
      rowSelection={{}}
      toolBarRender={() => [
        <NswButton key="allocate" variant="primary">Allocate Selected</NswButton>,
        <NswButton key="export" variant="secondary">Export</NswButton>,
      ]}
    />
  ),
};

export const Compact: Story = {
  render: () => (
    <NswProTable<PaymentRecord>
      columns={columns.filter(c => c.dataIndex !== 'allocatedTo')}
      dataSource={mockData.slice(0, 3)}
      rowKey="id"
      search={false}
      pagination={false}
      dateFormatter="string"
      headerTitle={<TableHeader>Recent Payments</TableHeader>}
      size="small"
      toolBarRender={false}
    />
  ),
};

export const Editable: Story = {
  render: () => {
    const editableColumns: ProColumns<PaymentRecord>[] = [
      { title: 'PRN', dataIndex: 'prn', width: 140, editable: false },
      { title: 'Revenue Type', dataIndex: 'revenueType', valueType: 'select', valueEnum: { 'Payroll Tax': { text: 'Payroll Tax' }, 'Land Tax': { text: 'Land Tax' }, 'Stamp Duty': { text: 'Stamp Duty' }, Fines: { text: 'Fines' } } },
      { title: 'Amount', dataIndex: 'amount', render: (_, record) => `$${record.amount.toFixed(2)}` },
      { title: 'Date', dataIndex: 'date', valueType: 'date' },
      { title: 'Status', dataIndex: 'status', render: (_, record) => <NswTag color={statusColorMap[record.status]}>{record.status}</NswTag> },
      { title: 'Actions', valueType: 'option', width: 200 },
    ];

    return (
      <NswProTable<PaymentRecord>
        columns={editableColumns}
        dataSource={mockData.slice(0, 4)}
        rowKey="id"
        search={false}
        pagination={false}
        dateFormatter="string"
        headerTitle={<TableHeader>Editable Payments</TableHeader>}
        editable={{ type: 'multiple' }}
        toolBarRender={() => [
          <NswButton key="add" variant="primary">Add Row</NswButton>,
        ]}
      />
    );
  },
};

export const WithExpandedRows: Story = {
  render: () => {
    const allocationData: Record<string, { account: string; amount: number; date: string }[]> = {
      '1': [{ account: 'A-12345', amount: 1250.00, date: '2026-02-01' }],
      '4': [{ account: 'A-12346', amount: 2000.00, date: '2026-02-02' }, { account: 'A-12349', amount: 1200.00, date: '2026-02-03' }],
      '6': [{ account: 'A-12347', amount: 4500.00, date: '2026-03-05' }],
    };

    return (
      <NswProTable<PaymentRecord>
        columns={columns}
        dataSource={mockData.filter(d => d.allocatedTo)}
        rowKey="id"
        search={false}
        pagination={false}
        dateFormatter="string"
        headerTitle={<TableHeader>Payments with Allocations</TableHeader>}
        expandable={{
          expandedRowRender: (record) => {
            const allocations = allocationData[record.id] || [];
            return (
              <div style={{ padding: '8px 16px' }}>
                <strong>Allocations</strong>
                <table style={{ width: '100%', marginTop: 8, borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #CDD3D6' }}>
                      <th style={{ textAlign: 'left', padding: '4px 8px' }}>Account</th>
                      <th style={{ textAlign: 'right', padding: '4px 8px' }}>Amount</th>
                      <th style={{ textAlign: 'left', padding: '4px 8px' }}>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allocations.map((a, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid #E4E4E6' }}>
                        <td style={{ padding: '4px 8px' }}>{a.account}</td>
                        <td style={{ textAlign: 'right', padding: '4px 8px' }}>${a.amount.toFixed(2)}</td>
                        <td style={{ padding: '4px 8px' }}>{a.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          },
        }}
        toolBarRender={false}
      />
    );
  },
};
