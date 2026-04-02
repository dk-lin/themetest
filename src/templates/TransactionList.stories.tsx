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

/* ── Import real sample data (first 50 records, hardcoded for CI) ── */
const transactions: Transaction[] = [
  { key: '1', id: 1, importDate: '18/06/2024', receiptDate: '12/06/2024', transactionType: 'DirectDebit', paymentMethod: 'Service NSW', creditDebit: 'CREDIT', remitter: 'Jade Mountain Pty Ltd', sourceDetails: 'stamp duty settlement ref', sourceReceiptId: 'SR-7892084', amount: 173187.79, fileSubType: 'DirectCredit', entryMethod: 'Electronic' },
  { key: '2', id: 2, importDate: '13/11/2024', receiptDate: '12/11/2024', transactionType: 'ServiceNSW', paymentMethod: 'Service NSW', creditDebit: 'DEBIT', remitter: 'Golden Gate Pty Ltd', sourceDetails: 'stamp duty settlement ref', sourceReceiptId: 'SR-5608542', amount: 153288.2, fileSubType: 'ServiceNSW', entryMethod: 'Batch' },
  { key: '3', id: 3, importDate: '28/11/2024', receiptDate: '26/11/2024', transactionType: 'DirectCredit', paymentMethod: 'EFT', creditDebit: 'DEBIT', remitter: 'Jade Mountain Pty Ltd', sourceDetails: 'march', sourceReceiptId: 'SR-4402295', amount: 302269.85, fileSubType: 'CreditCard', entryMethod: 'Manual' },
  { key: '4', id: 4, importDate: '09/09/2024', receiptDate: '09/09/2024', transactionType: 'BPAY', paymentMethod: 'Credit Card', creditDebit: 'CREDIT', remitter: 'Red Fort Pty Ltd', sourceDetails: 'mineral royalty Q3 2024', sourceReceiptId: 'SR-6173421', amount: 3436277.87, fileSubType: 'DirectCredit', entryMethod: 'Manual' },
  { key: '5', id: 5, importDate: '26/07/2024', receiptDate: '23/07/2024', transactionType: 'AUSPost', paymentMethod: 'Direct Credit', creditDebit: 'DEBIT', remitter: 'Obsidian Edge Pty Ltd', sourceDetails: 'WITHDRAWAL-PAYMENT RETURN 2413481', sourceReceiptId: 'SR-3674586', amount: 141618.49, fileSubType: 'BPAY', entryMethod: 'Manual' },
  { key: '6', id: 6, importDate: '16/11/2024', receiptDate: '11/11/2024', transactionType: 'DirectDebit', paymentMethod: 'Australia Post', creditDebit: 'CREDIT', remitter: 'Platinum Futures Pty Ltd', sourceDetails: 'WITHDRAWAL-PAYMENT RETURN 2413481', sourceReceiptId: 'SR-3970593', amount: 11467524.56, fileSubType: 'AUSPost', entryMethod: 'Batch' },
  { key: '7', id: 7, importDate: '08/11/2024', receiptDate: '07/11/2024', transactionType: 'WebCreditCard', paymentMethod: 'Australia Post', creditDebit: 'CREDIT', remitter: 'Obsidian Edge Pty Ltd', sourceDetails: 'stamp duty settlement ref', sourceReceiptId: 'SR-8369767', amount: 4545690.71, fileSubType: 'ServiceNSW', entryMethod: 'Batch' },
  { key: '8', id: 8, importDate: '25/06/2024', receiptDate: '23/06/2024', transactionType: 'DirectDebit', paymentMethod: 'Australia Post', creditDebit: 'DEBIT', remitter: 'Jade Mountain Pty Ltd', sourceDetails: 'WITHDRAWAL-PAYMENT RETURN 2413481', sourceReceiptId: 'SR-6458556', amount: 36024.76, fileSubType: 'BPAY', entryMethod: 'Electronic' },
  { key: '9', id: 9, importDate: '27/11/2024', receiptDate: '20/11/2024', transactionType: 'WebCreditCard', paymentMethod: 'Australia Post', creditDebit: 'DEBIT', remitter: 'Crimson Peak Pty Ltd', sourceDetails: 'WITHDRAWAL-DIRECT DEBIT RETURN 3521890', sourceReceiptId: 'SR-4788343', amount: 437783.23, fileSubType: 'CreditCard', entryMethod: 'Electronic' },
  { key: '10', id: 10, importDate: '05/09/2024', receiptDate: '29/08/2024', transactionType: 'ServiceNSW', paymentMethod: 'EFT', creditDebit: 'DEBIT', remitter: 'Obsidian Edge Pty Ltd', sourceDetails: 'WITHDRAWAL-DIRECT DEBIT RETURN 3521890', sourceReceiptId: 'SR-9316503', amount: 155597.43, fileSubType: 'DirectCredit', entryMethod: 'Batch' },
  { key: '11', id: 11, importDate: '10/06/2024', receiptDate: '03/06/2024', transactionType: 'DirectDebit', paymentMethod: 'Direct Debit', creditDebit: 'DEBIT', remitter: 'Quartz Holdings Pty Ltd', sourceDetails: 'WITHDRAWAL-DIRECT DEBIT RETURN 3521890', sourceReceiptId: 'SR-5482541', amount: 99274.21, fileSubType: 'DirectCredit', entryMethod: 'Batch' },
  { key: '12', id: 12, importDate: '02/10/2024', receiptDate: '02/10/2024', transactionType: 'DirectCredit', paymentMethod: 'Credit Card', creditDebit: 'CREDIT', remitter: 'Onyx Group Pty Ltd', sourceDetails: 'march', sourceReceiptId: 'SR-4399215', amount: 1426412.17, fileSubType: 'ServiceNSW', entryMethod: 'Manual' },
  { key: '13', id: 13, importDate: '24/09/2024', receiptDate: '24/09/2024', transactionType: 'AUSPost', paymentMethod: 'EFT', creditDebit: 'CREDIT', remitter: 'Platinum Futures Pty Ltd', sourceDetails: 'mineral royalty Q3 2024', sourceReceiptId: 'SR-4699946', amount: 10433173.26, fileSubType: 'DirectDebit', entryMethod: 'Electronic' },
  { key: '14', id: 14, importDate: '06/09/2024', receiptDate: '06/09/2024', transactionType: 'WebCreditCard', paymentMethod: 'BPAY', creditDebit: 'DEBIT', remitter: 'Emerald Bay Pty Ltd', sourceDetails: 'mineral royalty Q3 2024', sourceReceiptId: 'SR-1740448', amount: 19491.62, fileSubType: 'CreditCard', entryMethod: 'Electronic' },
  { key: '15', id: 15, importDate: '22/08/2024', receiptDate: '16/08/2024', transactionType: 'BPAY', paymentMethod: 'Service NSW', creditDebit: 'DEBIT', remitter: 'Platinum Futures Pty Ltd', sourceDetails: 'stamp duty settlement ref', sourceReceiptId: 'SR-7584080', amount: 17781.97, fileSubType: 'DirectDebit', entryMethod: 'Electronic' },
  { key: '16', id: 16, importDate: '14/08/2024', receiptDate: '11/08/2024', transactionType: 'DirectDebit', paymentMethod: 'Service NSW', creditDebit: 'DEBIT', remitter: 'Golden Gate Pty Ltd', sourceDetails: 'quarterly payroll remittance', sourceReceiptId: 'SR-8854134', amount: 469440.6, fileSubType: 'BPAY', entryMethod: 'Batch' },
  { key: '17', id: 17, importDate: '22/09/2024', receiptDate: '18/09/2024', transactionType: 'DirectCredit', paymentMethod: 'Credit Card', creditDebit: 'DEBIT', remitter: 'Red Fort Pty Ltd', sourceDetails: 'OSKO-PAYMENT-20240901-REF', sourceReceiptId: 'SR-4708309', amount: 182377.22, fileSubType: 'CreditCard', entryMethod: 'Batch' },
  { key: '18', id: 18, importDate: '20/08/2024', receiptDate: '18/08/2024', transactionType: 'DirectDebit', paymentMethod: 'EFT', creditDebit: 'CREDIT', remitter: 'Golden Gate Pty Ltd', sourceDetails: 'annual land tax assessment', sourceReceiptId: 'SR-5277588', amount: 14830303.83, fileSubType: 'CreditCard', entryMethod: 'Electronic' },
  { key: '19', id: 19, importDate: '18/07/2024', receiptDate: '11/07/2024', transactionType: 'AUSPost', paymentMethod: 'Credit Card', creditDebit: 'CREDIT', remitter: 'Jade Mountain Pty Ltd', sourceDetails: 'mineral royalty Q3 2024', sourceReceiptId: 'SR-1120246', amount: 4854766.12, fileSubType: 'DirectCredit', entryMethod: 'Manual' },
  { key: '20', id: 20, importDate: '04/11/2024', receiptDate: '30/10/2024', transactionType: 'WebCreditCard', paymentMethod: 'Direct Debit', creditDebit: 'CREDIT', remitter: 'Jade Mountain Pty Ltd', sourceDetails: 'OSKO-PAYMENT-20240901-REF', sourceReceiptId: 'SR-9224392', amount: 9954118.4, fileSubType: 'CreditCard', entryMethod: 'Electronic' },
  { key: '21', id: 21, importDate: '02/11/2024', receiptDate: '30/10/2024', transactionType: 'ServiceNSW', paymentMethod: 'EFT', creditDebit: 'CREDIT', remitter: 'Copper Bottom Pty Ltd', sourceDetails: 'WPACAU2SXXXN20181127000000064213740', sourceReceiptId: 'SR-1678609', amount: 4952711.01, fileSubType: 'CreditCard', entryMethod: 'Manual' },
  { key: '22', id: 22, importDate: '15/08/2024', receiptDate: '09/08/2024', transactionType: 'DirectCredit', paymentMethod: 'Direct Debit', creditDebit: 'CREDIT', remitter: 'Blue Yonder Pty Ltd', sourceDetails: 'march', sourceReceiptId: 'SR-1626014', amount: 5879371.82, fileSubType: 'DirectDebit', entryMethod: 'Electronic' },
  { key: '23', id: 23, importDate: '21/08/2024', receiptDate: '16/08/2024', transactionType: 'DirectDebit', paymentMethod: 'Credit Card', creditDebit: 'CREDIT', remitter: 'Crimson Peak Pty Ltd', sourceDetails: 'BPAY-REF-20240823-001', sourceReceiptId: 'SR-9537073', amount: 14638287.35, fileSubType: 'ServiceNSW', entryMethod: 'Manual' },
  { key: '24', id: 24, importDate: '22/11/2024', receiptDate: '21/11/2024', transactionType: 'DirectDebit', paymentMethod: 'Service NSW', creditDebit: 'CREDIT', remitter: 'Onyx Group Pty Ltd', sourceDetails: 'annual land tax assessment', sourceReceiptId: 'SR-2870368', amount: 6674312.77, fileSubType: 'CreditCard', entryMethod: 'Electronic' },
  { key: '25', id: 25, importDate: '01/06/2024', receiptDate: '27/05/2024', transactionType: 'WebCreditCard', paymentMethod: 'EFT', creditDebit: 'DEBIT', remitter: 'Amber Wave Pty Ltd', sourceDetails: 'march', sourceReceiptId: 'SR-1798122', amount: 378262.33, fileSubType: 'DirectCredit', entryMethod: 'Batch' },
];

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
                  onSearch: () => {},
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
