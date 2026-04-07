import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ConfigProvider, Input, Button, Space } from 'antd';
import enUS from 'antd/locale/en_US';
import { MenuFoldOutlined, MenuUnfoldOutlined, SearchOutlined, DashboardOutlined, ToolOutlined, AuditOutlined, BarChartOutlined, SettingOutlined } from '@ant-design/icons';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import type { ProColumns } from '../components/NswProTable';
import { NswProTable } from '../components/NswProTable';
import { NswLayout } from '../components/NswLayout';
import { NswMenu } from '../components/NswMenu';
import { NswBreadcrumb } from '../components/NswBreadcrumb';
import { NswDatePicker } from '../components/NswDatePicker';
import { NswTag } from '../components/NswTag';
import type { NswTagProps } from '../components/NswTag';
import { StatusBadge } from '../components/StatusBadge';
import type { StatusType } from '../components/StatusBadge';
import { NswDrawer } from '../components/NswDrawer';
import { NswButton } from '../components/NswButton';
import { NswInput } from '../components/NswInput';
import { NswLink, NswTitle, NswText } from '../components/NswTypography';
import { nswTokens } from '../theme';
import rawTransactions from './import-transactions-500.json';
import nswLogo from '../assets/nsw-government-logo.png';

/* ── Storybook cross-navigation ── */
const storyRoutes: Record<string, string> = {
  status: 'payment-integrator-demo-status-summary--default',
  transactions: 'payment-integrator-demo-transaction-list--default',
};
const navigateToStory = (key: string) => {
  const storyId = storyRoutes[key];
  if (storyId && window.top) {
    window.top.location.href = window.top.location.pathname + '?path=/story/' + storyId;
  }
};

/* ── Sidebar menu items ── */
const sideMenuItems = [
  { key: 'status', icon: <DashboardOutlined />, label: 'Status' },
  { key: 'operations', icon: <ToolOutlined />, label: 'Operations', children: [
    { key: 'error-resolution', label: 'Error resolution' },
    { key: 'file-management', label: 'File management' },
    { key: 'suspense-management', label: 'Suspense management' },
  ]},
  { key: 'search', icon: <SearchOutlined />, label: 'Search' },
  { key: 'reconciliation', icon: <AuditOutlined />, label: 'Reconciliation', children: [
    { key: 'import-reconciliation', label: 'Import reconciliation' },
    { key: 'bank-reconciliation', label: 'Bank reconciliation' },
  ]},
  { key: 'reports', icon: <BarChartOutlined />, label: 'Reports', children: [
    { key: 'transactions', label: 'Transactions' },
    { key: 'payment-channels', label: 'Payment channels' },
    { key: 'client', label: 'Client' },
    { key: 'reversals', label: 'Reversals' },
  ]},
  { key: 'system', icon: <SettingOutlined />, label: 'System', children: [
    { key: 'summary', label: 'Summary' },
    { key: 'actions', label: 'Actions' },
    { key: 'audit', label: 'Audit' },
  ]},
];

/* ── Data type with all AC-required fields ── */
type Transaction = {
  key: string;
  id: number;
  receiptDate: string;
  importDate: string;
  paymentMethod: string;
  sourceReceiptId: string;
  customerBsb: string;
  customerAccount: string;
  amount: number;
  sourceDetails: string;
  remitter: string;
  revenueType: string;
  returnPeriod: string;
  status: string;
  creditDebit: string;
  transactionType: string;
};

/* ── Transform JSON data ── */
const fmt = (iso: string) => {
  const d = new Date(iso);
  return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
};

const statusOpts = ['Imported', 'Pending', 'Exported', 'Suspense', 'Error'];
const revTypes = ['Payroll Tax', 'Land Tax', 'Stamp Duty', 'Mineral Royalty', 'Parking Space Levy', ''];
const retPeriods = ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024', 'FY2024', ''];

const transactions: Transaction[] = (rawTransactions as any[]).map((t: any, i: number) => ({
  key: String(t.id),
  id: t.id,
  receiptDate: fmt(t.receiptDate),
  importDate: fmt(t.importDate),
  paymentMethod: t.paymentMethod,
  sourceReceiptId: t.sourceReceiptId,
  customerBsb: t.customerBsb,
  customerAccount: t.customerAccount,
  amount: t.amount,
  sourceDetails: t.sourceDetails,
  remitter: t.remitter,
  revenueType: revTypes[i % revTypes.length],
  returnPeriod: retPeriods[i % retPeriods.length],
  status: statusOpts[i % statusOpts.length],
  creditDebit: t.creditDebit,
  transactionType: t.transactionType,
}));

/* ── Column search dropdown helper ── */
const colSearch = (dataIndex: keyof Transaction): Partial<ProColumns<Transaction>> => ({
  filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
    <div style={{ padding: 8 }}>
      <Input
        placeholder={'Search ' + String(dataIndex)}
        value={selectedKeys[0]}
        onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
        onPressEnter={() => confirm()}
        style={{ marginBottom: 8, display: 'block' }}
      />
      <Space>
        <Button type="primary" onClick={() => confirm()} icon={<SearchOutlined />} size="small" style={{ width: 90 }}>Search</Button>
        <Button onClick={() => { clearFilters?.(); confirm(); }} size="small" style={{ width: 90 }}>Reset</Button>
      </Space>
    </div>
  ),
  filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? nswTokens.brand.supplementary : undefined }} />,
  onFilter: (value, record) => String(record[dataIndex]).toLowerCase().includes(String(value).toLowerCase()),
});

const uv = (field: keyof Transaction) =>
  [...new Set(transactions.map((t) => String(t[field])))].sort().map((v) => ({ text: v, value: v }));

const statusColor: Record<string, StatusType> = { Imported: 'pending', Pending: 'warning', Exported: 'success', Suspense: 'error', Error: 'error' };

/* ── Columns are defined inside the component to access openDrawer ── */

const siderTheme = { components: { Menu: {
  itemColor: 'rgba(0,0,0,0.85)', itemHoverColor: nswTokens.brand.dark, itemHoverBg: nswTokens.grey.offWhite,
  itemSelectedColor: nswTokens.brand.dark, itemSelectedBg: nswTokens.brand.light, itemBg: 'transparent', subMenuItemBg: 'transparent',
  itemBorderRadius: 0, activeBarBorderWidth: 3, fontSize: 14, itemHeight: 40,
}}};

const TransactionListPage = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedTxn, setSelectedTxn] = useState<Transaction | null>(null);
  const [drawerType, setDrawerType] = useState<'transaction' | 'client'>('transaction');
  const [searchText, setSearchText] = useState('');

  const filteredData = searchText
    ? transactions.filter((t) =>
        Object.values(t).some((v) =>
          String(v).toLowerCase().includes(searchText.toLowerCase())
        )
      )
    : transactions;

  const openDrawer = (record: Transaction, type: 'transaction' | 'client') => {
    setSelectedTxn(record);
    setDrawerType(type);
    setDrawerOpen(true);
  };

  const columns: ProColumns<Transaction>[] = [
    { title: 'Receipt date', dataIndex: 'receiptDate', sorter: true, width: 120, defaultSortOrder: 'descend' },
    { title: 'Import date', dataIndex: 'importDate', sorter: true, width: 120 },
    { title: 'Channel', dataIndex: 'paymentMethod', width: 130, filters: uv('paymentMethod'), onFilter: (v, r) => r.paymentMethod === v },
    { title: 'Transaction ID', dataIndex: 'sourceReceiptId', width: 145, sorter: true, ...colSearch('sourceReceiptId'),
      render: (_, r) => <NswLink onClick={() => openDrawer(r, 'transaction')} style={{ color: nswTokens.brand.dark, cursor: 'pointer' }}>{r.sourceReceiptId}</NswLink> },
    { title: 'Bank BSB', dataIndex: 'customerBsb', width: 110 },
    { title: 'Bank Account', dataIndex: 'customerAccount', width: 130 },
    { title: 'Amount', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, width: 150, align: 'right' as const, ...colSearch('amount'),
      render: (_, r) => '$' + r.amount.toLocaleString('en-AU', { minimumFractionDigits: 2 }) },
    { title: 'Invoice/Details', dataIndex: 'sourceDetails', width: 280, sorter: true, ellipsis: true, ...colSearch('sourceDetails') },
    { title: 'Client ID', dataIndex: 'remitter', width: 200, sorter: true, ellipsis: true, ...colSearch('remitter'),
      render: (_, r) => <NswLink onClick={() => openDrawer(r, 'client')} style={{ color: nswTokens.brand.dark, cursor: 'pointer' }}>{r.remitter}</NswLink> },
    { title: 'Revenue Type', dataIndex: 'revenueType', width: 150, filters: revTypes.filter(Boolean).map(r => ({ text: r, value: r })), onFilter: (v, r) => r.revenueType === v },
    { title: 'Return Period', dataIndex: 'returnPeriod', width: 130 },
    { title: 'Status', dataIndex: 'status', width: 110, filters: statusOpts.map(s => ({ text: s, value: s })), onFilter: (v, r) => r.status === v,
      render: (_, r) => <StatusBadge type={statusColor[r.status]}>{r.status}</StatusBadge> },
    { title: 'Credit/Debit', dataIndex: 'creditDebit', width: 115, filters: [{ text: 'CREDIT', value: 'CREDIT' }, { text: 'DEBIT', value: 'DEBIT' }], onFilter: (v, r) => r.creditDebit === v,
      render: (_, r) => <NswTag variant={r.creditDebit === 'CREDIT' ? 'success' : 'error'}>{r.creditDebit}</NswTag> },
  ];
  return (
    <ConfigProvider locale={enUS}>
    <ProConfigProvider intl={enUSIntl}>
    <NswLayout style={{ minHeight: '100vh' }}>
      <div style={{ background: nswTokens.brand.dark, padding: '8px 16px' }}>
        <NswText style={{ color: nswTokens.grey.white, fontSize: 12, lineHeight: '18px' }}>A NSW Government website</NswText>
      </div>
      <NswLayout.Header style={{ background: nswTokens.grey.white, borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', height: 48, padding: '0 16px', lineHeight: '48px' }}>
        <img src={nswLogo} alt="NSW Government" style={{ height: 22, marginRight: 8 }} />
        <NswTitle level={5} style={{ color: nswTokens.brand.dark, margin: 0, whiteSpace: 'nowrap', marginRight: nswTokens.spacing.lg }}>Payment Integrator</NswTitle>
        <div style={{ flex: 1 }} />
        <NswText type="secondary" style={{ marginRight: nswTokens.spacing.lg }}>Status as 13:06 25/02/2026</NswText>
        <NswText style={{ cursor: 'pointer' }}>Logout</NswText>
      </NswLayout.Header>
      <NswLayout>
        <NswLayout.Sider aria-label="Main navigation" collapsible collapsed={collapsed} onCollapse={setCollapsed} width={240} collapsedWidth={48} theme="light"
          trigger={<div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', padding: collapsed ? 0 : '0 16px', height: 40, borderTop: '1px solid #f0f0f0', cursor: 'pointer' }}>{collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}</div>}
          style={{ background: nswTokens.grey.white, borderRight: '1px solid #f0f0f0', overflow: 'auto', position: 'sticky', top: 0, height: '100vh', alignSelf: 'flex-start' }}>
          <ConfigProvider theme={siderTheme}>
            <NswMenu aria-label="Main navigation" mode="inline" selectedKeys={['transactions']} defaultOpenKeys={collapsed ? [] : ['operations', 'reconciliation', 'reports', 'system']} items={sideMenuItems} inlineCollapsed={collapsed} style={{ border: 'none' }} onClick={({ key }) => navigateToStory(key)} />
          </ConfigProvider>
        </NswLayout.Sider>
        <NswLayout style={{ background: '#e4e4e6', display: 'flex', flexDirection: 'column' }}>
          <div style={{ background: nswTokens.grey.white, padding: '16px 24px', flexShrink: 0, position: 'sticky', top: 0, zIndex: 10, borderBottom: '1px solid #f0f0f0' }}>
            <NswBreadcrumb showHome={false} items={[
              { title: <NswText type="secondary">Payment integrator</NswText> },
              { title: <NswText type="secondary">Reports</NswText> },
              { title: <NswText>Transactions</NswText> },
            ]} style={{ marginBottom: nswTokens.spacing.sm }} />
            <NswTitle level={4} style={{ margin: 0 }}>Transactions</NswTitle>
          </div>
          <NswLayout.Content style={{ padding: nswTokens.spacing.md, overflow: 'auto' }}>
            <NswProTable<Transaction>
              columns={columns.map(col => ({ ...col, title: typeof col.title === 'string' ? <span style={{ whiteSpace: 'nowrap' }}>{col.title}</span> : col.title }))}
              dataSource={filteredData}
              rowKey="key"
              search={false}
              dateFormatter="string"
              headerTitle="Transactions"
              options={{ reload: true, density: true, setting: true, fullScreen: true }}
              defaultSize="middle"
              columnsState={{ persistenceType: 'localStorage', persistenceKey: 'pi-txn-columns' }}
              scroll={{ x: 2200 }}
              pagination={{ defaultPageSize: 50, showSizeChanger: true, showQuickJumper: true, pageSizeOptions: ['50', '100', '200', '500'] }}
              toolBarRender={() => [
                <div key="date" style={{ marginBottom: -nswTokens.spacing.md }}>
                  <NswDatePicker label="Filter date" hideLabel placeholder="Select date" style={{ width: 160 }} />
                </div>,
              ]}
              toolbar={{ search: { placeholder: 'Search transactions...', allowClear: true, style: { width: 232 }, onSearch: (v: string) => setSearchText(v) } }}
            />
          </NswLayout.Content>
        </NswLayout>
      </NswLayout>
    </NswLayout>

    <NswDrawer
      title={selectedTxn ? (drawerType === 'transaction' ? 'Transaction no. ' + selectedTxn.sourceReceiptId : selectedTxn.remitter) : ''}
      open={drawerOpen}
      onClose={() => setDrawerOpen(false)}
      width={480}
      footer={
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: nswTokens.spacing.sm }}>
          <NswButton variant="secondary" onClick={() => setDrawerOpen(false)}>Cancel</NswButton>
          <NswButton variant="primary" onClick={() => setDrawerOpen(false)}>Update</NswButton>
        </div>
      }
    >
      {selectedTxn && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {[
            { label: 'Import date', value: selectedTxn.importDate },
            { label: 'Receipt date', value: selectedTxn.receiptDate },
            { label: 'Revenue type', value: selectedTxn.revenueType, editable: true },
            { label: 'Channel', value: selectedTxn.paymentMethod },
            { label: 'Status date', value: selectedTxn.importDate },
            { label: 'Client ref', value: selectedTxn.remitter, editable: true },
            { label: 'Invoice no.', value: selectedTxn.sourceDetails, editable: true },
            { label: 'Trace ID', value: String(selectedTxn.id), editable: true },
            { label: 'Status', value: selectedTxn.status, isStatus: true },
            { label: 'Amount', value: '$' + selectedTxn.amount.toLocaleString('en-AU', { minimumFractionDigits: 2 }) },
          ].map((row) => (
            <div key={row.label} style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #f0f0f0', minHeight: 56 }}>
              <div style={{ width: 140, flexShrink: 0, padding: '16px 0 16px 16px', background: '#fafafa', alignSelf: 'stretch', display: 'flex', alignItems: 'center' }}>
                <NswText strong>{row.label}</NswText>
              </div>
              <div style={{ flex: 1, padding: '8px 16px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                {row.isStatus ? (
                  <StatusBadge type={statusColor[row.value] || 'pending'}>{row.value}</StatusBadge>
                ) : row.editable ? (
                  <input
                    defaultValue={row.value}
                    style={{ width: '100%', border: '1px solid #d9d9d9', borderRadius: 2, padding: '4px 11px', fontSize: 14, fontFamily: nswTokens.typography.fontFamily }}
                  />
                ) : (
                  <NswText>{row.value}</NswText>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </NswDrawer>

    </ProConfigProvider>
    </ConfigProvider>
  );
};

const meta: Meta = {
  title: 'Payment Integrator Demo/Transaction List',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;
export const Default: StoryObj = { render: () => <TransactionListPage /> };
