import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ConfigProvider, Input, Button, Space } from 'antd';
import enUS from 'antd/locale/en_US';
import { MenuFoldOutlined, MenuUnfoldOutlined, SearchOutlined } from '@ant-design/icons';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import type { ProColumns } from '../components/NswProTable';
import { NswProTable } from '../components/NswProTable';
import { NswLayout } from '../components/NswLayout';
import { NswMenu } from '../components/NswMenu';
import { NswBreadcrumb } from '../components/NswBreadcrumb';
import { NswDatePicker } from '../components/NswDatePicker';
import { NswTag } from '../components/NswTag';
import { NswLink, NswTitle, NswText } from '../components/NswTypography';
import { nswTokens } from '../theme';

/* ── Sidebar menu items (shared with Status Summary) ── */
const sideMenuItems = [
  { key: 'status', label: 'Status' },
  {
    key: 'operations', label: 'Operations',
    children: [
      { key: 'error-resolution', label: 'Error resolution' },
      { key: 'file-management', label: 'File management' },
      { key: 'suspense-management', label: 'Suspense management' },
    ],
  },
  { key: 'search', label: 'Search' },
  {
    key: 'reconciliation', label: 'Reconciliation',
    children: [
      { key: 'import-reconciliation', label: 'Import reconciliation' },
      { key: 'bank-reconciliation', label: 'Bank reconciliation' },
    ],
  },
  {
    key: 'reports', label: 'Reports',
    children: [
      { key: 'transactions', label: 'Transactions' },
      { key: 'payment-channels', label: 'Payment channels' },
      { key: 'client', label: 'Client' },
      { key: 'reversals', label: 'Reversals' },
    ],
  },
  {
    key: 'system', label: 'System',
    children: [
      { key: 'summary', label: 'Summary' },
      { key: 'actions', label: 'Actions' },
      { key: 'audit', label: 'Audit' },
    ],
  },
];

/* ── Transaction data type ── */
type Transaction = {
  key: string;
  id: number;
  importDate: string;
  receiptDate: string;
  transactionType: string;
  paymentMethod: string;
  creditDebit: string;
  remitter: string;
  sourceDetails: string;
  sourceReceiptId: string;
  amount: number;
  fileSubType: string;
  entryMethod: string;
};

/* ── Import real sample data ── */
import rawTransactions from './import-transactions-500.json';

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
};

const transactions: Transaction[] = (rawTransactions as any[]).map((t) => ({
  key: String(t.id),
  id: t.id,
  importDate: formatDate(t.importDate),
  receiptDate: formatDate(t.receiptDate),
  transactionType: t.transactionType,
  paymentMethod: t.paymentMethod,
  creditDebit: t.creditDebit,
  remitter: t.remitter,
  sourceDetails: t.sourceDetails,
  sourceReceiptId: t.sourceReceiptId,
  amount: t.amount,
  fileSubType: t.fileSubType,
  entryMethod: t.entryMethod,
}));

/* ── Column search helper (Ant Design filterDropdown pattern) ── */
const getColumnSearchProps = (dataIndex: keyof Transaction): Partial<ProColumns<Transaction>> => ({
  filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
    <div style={{ padding: 8 }}>
      <Input
        placeholder={`Search ${String(dataIndex)}`}
        value={selectedKeys[0]}
        onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
        onPressEnter={() => confirm()}
        style={{ marginBottom: 8, display: 'block' }}
      />
      <Space>
        <Button type="primary" onClick={() => confirm()} icon={<SearchOutlined />} size="small" style={{ width: 90 }}>
          Search
        </Button>
        <Button onClick={() => { clearFilters?.(); confirm(); }} size="small" style={{ width: 90 }}>
          Reset
        </Button>
      </Space>
    </div>
  ),
  filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? nswTokens.brand.supplementary : undefined }} />,
  onFilter: (value, record) =>
    String(record[dataIndex]).toLowerCase().includes(String(value).toLowerCase()),
});

/* ── ProTable columns mapped to real data ── */
const uniqueValues = (field: keyof Transaction) =>
  [...new Set(transactions.map((t) => String(t[field])))].sort().map((v) => ({ text: v, value: v }));

const columns: ProColumns<Transaction>[] = [
  { title: 'Import date', dataIndex: 'importDate', sorter: true, width: 120 },
  { title: 'Receipt date', dataIndex: 'receiptDate', sorter: true, width: 120 },
  {
    title: 'Type', dataIndex: 'transactionType', width: 130,
    filters: uniqueValues('transactionType'),
    onFilter: (value, record) => record.transactionType === value,
  },
  {
    title: 'Channel', dataIndex: 'paymentMethod', width: 130,
    filters: uniqueValues('paymentMethod'),
    onFilter: (value, record) => record.paymentMethod === value,
  },
  {
    title: 'Credit/Debit', dataIndex: 'creditDebit', width: 115,
    filters: [{ text: 'CREDIT', value: 'CREDIT' }, { text: 'DEBIT', value: 'DEBIT' }],
    onFilter: (value, record) => record.creditDebit === value,
    render: (_, record) => (
      <NswTag color={record.creditDebit === 'CREDIT' ? 'success' : 'error'}>{record.creditDebit}</NswTag>
    ),
  },
  {
    title: 'Receipt ID', dataIndex: 'sourceReceiptId', width: 140, sorter: true,
    ...getColumnSearchProps('sourceReceiptId'),
    render: (_, record) => (
      <NswLink href="#" style={{ color: nswTokens.brand.dark }}>{record.sourceReceiptId}</NswLink>
    ),
  },
  { title: 'Remitter', dataIndex: 'remitter', width: 200, sorter: true, ellipsis: true, ...getColumnSearchProps('remitter') },
  { title: 'Details', dataIndex: 'sourceDetails', width: 300, sorter: true, ellipsis: true, ...getColumnSearchProps('sourceDetails') },
  {
    title: 'Amount', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, width: 150, align: 'right' as const,
    ...getColumnSearchProps('amount'),
    render: (_, record) => `$${record.amount.toLocaleString('en-AU', { minimumFractionDigits: 2 })}`,
  },
];

/* ── Sider menu theme ── */
const siderMenuTheme = {
  components: {
    Menu: {
      itemColor: 'rgba(0,0,0,0.85)',
      itemHoverColor: nswTokens.brand.dark,
      itemHoverBg: nswTokens.grey.offWhite,
      itemSelectedColor: nswTokens.brand.dark,
      itemSelectedBg: nswTokens.brand.light,
      itemBg: 'transparent',
      subMenuItemBg: 'transparent',
      fontSize: 14,
      itemHeight: 40,
    },
  },
};


/* ── Main Page Component ── */
const TransactionListPage = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <ConfigProvider locale={enUS}>
    <NswLayout style={{ minHeight: '100vh' }}>
      {/* NSW Government masthead banner */}
      <div style={{ background: nswTokens.brand.dark, padding: '8px 16px' }}>
        <NswText style={{ color: nswTokens.grey.white, fontSize: 12, lineHeight: '18px' }}>
          A NSW Government website
        </NswText>
      </div>

      {/* Light header bar */}
      <NswLayout.Header
        style={{
          background: nswTokens.grey.white,
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          alignItems: 'center',
          height: 48,
          padding: '0 16px',
          lineHeight: '48px',
        }}
      >
        <NswTitle level={5} style={{ color: nswTokens.brand.dark, margin: 0, whiteSpace: 'nowrap', marginRight: nswTokens.spacing.lg }}>
          Payment Integrator
        </NswTitle>
        <div style={{ flex: 1 }} />
        <NswText type="secondary" style={{ marginRight: nswTokens.spacing.lg }}>
          Status as 13:06 25/02/2026
        </NswText>
        <NswText style={{ cursor: 'pointer' }}>Logout</NswText>
      </NswLayout.Header>

      <NswLayout>
        {/* Collapsible sidebar */}
        <NswLayout.Sider
          aria-label="Main navigation"
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          width={240}
          collapsedWidth={48}
          theme="light"
          trigger={
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: collapsed ? 'center' : 'flex-start',
              padding: collapsed ? 0 : '0 16px',
              height: 40,
              borderTop: '1px solid #f0f0f0',
              cursor: 'pointer',
            }}>
              {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            </div>
          }
          style={{
            background: nswTokens.grey.white,
            borderRight: '1px solid #f0f0f0',
            overflow: 'auto',
          }}
        >
          <ConfigProvider theme={siderMenuTheme}>
            <NswMenu
              aria-label="Main navigation"
              mode="inline"
              selectedKeys={['transactions']}
              defaultOpenKeys={collapsed ? [] : ['operations', 'reconciliation', 'reports', 'system']}
              items={sideMenuItems}
              inlineCollapsed={collapsed}
              style={{ border: 'none' }}
            />
          </ConfigProvider>
        </NswLayout.Sider>

        {/* Content area */}
        <NswLayout style={{ background: '#e4e4e6', display: 'flex', flexDirection: 'column' }}>
          {/* Page header — sticky */}
          <div style={{
            background: nswTokens.grey.white,
            padding: '16px 24px',
            flexShrink: 0,
            position: 'sticky',
            top: 0,
            zIndex: 10,
            borderBottom: '1px solid #f0f0f0',
          }}>
            <NswBreadcrumb
              showHome={false}
              items={[
                { title: <NswText type="secondary">Payment integrator</NswText> },
                { title: <NswText type="secondary">Reports</NswText> },
                { title: <NswText>Transactions</NswText> },
              ]}
              style={{ marginBottom: nswTokens.spacing.sm }}
            />
            <NswTitle level={4} style={{ margin: 0 }}>Transactions</NswTitle>
          </div>

          {/* Main content */}
          <NswLayout.Content style={{ padding: nswTokens.spacing.md, overflow: 'auto' }}>
            <NswProTable<Transaction>
              columns={columns.map(col => ({ ...col, title: typeof col.title === 'string' ? <span style={{ whiteSpace: 'nowrap' }}>{col.title}</span> : col.title }))}
              dataSource={transactions}
              rowKey="key"
              search={false}
              dateFormatter="string"
              headerTitle="Table Title"
              options={{
                reload: true,
                density: true,
                setting: true,
                fullScreen: true,
              }}
              size="middle"
              scroll={{ x: 1500 }}
              pagination={{
                defaultPageSize: 50,
                showSizeChanger: true,
                showQuickJumper: true,
                pageSizeOptions: ['50', '100', '200', '500'],
              }}
              toolBarRender={() => [
                <div key="date" style={{ marginBottom: -nswTokens.spacing.md }}>
                  <NswDatePicker
                    label="Filter date"
                    hideLabel
                    placeholder="Select date"
                    style={{ width: 160 }}
                  />
                </div>,
              ]}
              toolbar={{
                search: {
                  placeholder: 'input search text',
                  allowClear: true,
                  style: { width: 232 },
                },
              }}
            />
          </NswLayout.Content>
        </NswLayout>
      </NswLayout>
    </NswLayout>
    </ConfigProvider>
  );
};

/* ── Storybook meta ── */
const meta: Meta = {
  title: 'Payment Integrator Demo/Transaction List',
  tags: ['autodocs'],
  decorators: [(Story) => <ProConfigProvider intl={enUSIntl}><Story /></ProConfigProvider>],
  parameters: { layout: 'fullscreen' },
};
export default meta;
export const Default: StoryObj = { render: () => <TransactionListPage /> };
