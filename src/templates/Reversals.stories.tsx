import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ConfigProvider, Input, Space, Badge } from 'antd';
import enUS from 'antd/locale/en_US';
import { SearchOutlined } from '@ant-design/icons';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import type { ProColumns } from '../components/NswProTable';
import { NswProTable } from '../components/NswProTable';
import { NswDrawer } from '../components/NswDrawer';
import { NswButton } from '../components/NswButton';
import { StatusBadge } from '../components/StatusBadge';
import type { StatusType } from '../components/StatusBadge';
import { NswText } from '../components/NswTypography';
import { nswTokens } from '../theme';
import rawData from './import-transactions-500.json';
import PageShell from './_shared/PageShell';

type Txn = {
  key: string; id: number; receiptDate: string; importDate: string;
  paymentMethod: string; sourceReceiptId: string; amount: number;
  sourceDetails: string; remitter: string; status: string; creditDebit: string;
};

const fmt = (iso: string) => { const d = new Date(iso); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear(); };
const statusOpts = ['Imported','Pending','Exported','Suspense','Error'];
const statusMap: Record<string, StatusType> = { Imported: 'pending', Pending: 'warning', Exported: 'success', Suspense: 'error', Error: 'error' };

const reversals: Txn[] = (rawData as any[])
  .map((t: any, i: number) => ({
    key: String(t.id), id: t.id, receiptDate: fmt(t.receiptDate), importDate: fmt(t.importDate),
    paymentMethod: t.paymentMethod, sourceReceiptId: t.sourceReceiptId, amount: t.amount,
    sourceDetails: t.sourceDetails, remitter: t.remitter, status: statusOpts[i % statusOpts.length], creditDebit: t.creditDebit,
  }))
  .filter(t => t.creditDebit === 'DEBIT');

const colSearch = (dataIndex: keyof Txn): Partial<ProColumns<Txn>> => ({
  filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
    <div style={{ padding: 8 }}>
      <Input placeholder="Search" value={selectedKeys[0]} onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])} onPressEnter={() => confirm()} style={{ marginBottom: 8, display: 'block' }} />
      <Space><NswButton variant="primary" onClick={() => confirm()} icon={<SearchOutlined />} size="small">Search</NswButton><NswButton variant="secondary" onClick={() => { clearFilters?.(); confirm(); }} size="small">Reset</NswButton></Space>
    </div>
  ),
  filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? nswTokens.brand.supplementary : undefined }} />,
  onFilter: (value, record) => String(record[dataIndex]).toLowerCase().includes(String(value).toLowerCase()),
});

const uv = (field: keyof Txn) => [...new Set(reversals.map((t) => String(t[field])))].sort().map((v) => ({ text: v, value: v }));

function ReversalsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selected, setSelected] = useState<Txn | null>(null);
  const [searchText, setSearchText] = useState('');

  const filtered = searchText ? reversals.filter(t => Object.values(t).some(v => String(v).toLowerCase().includes(searchText.toLowerCase()))) : reversals;
  const open = (r: Txn) => { setSelected(r); setDrawerOpen(true); };

  const columns: ProColumns<Txn>[] = [
    { title: 'Receipt date', dataIndex: 'receiptDate', sorter: true, width: 120, defaultSortOrder: 'descend' },
    { title: 'Import date', dataIndex: 'importDate', sorter: true, width: 120 },
    { title: 'Channel', dataIndex: 'paymentMethod', width: 130, filters: uv('paymentMethod'), onFilter: (v, r) => r.paymentMethod === v },
    { title: 'Transaction ID', dataIndex: 'sourceReceiptId', width: 145, ...colSearch('sourceReceiptId'),
      render: (_, r) => <a onClick={() => open(r)} style={{ color: nswTokens.brand.dark, cursor: 'pointer' }}>{r.sourceReceiptId}</a> },
    { title: 'Status', dataIndex: 'status', width: 110,
      filters: statusOpts.map(s => ({ text: s, value: s })), onFilter: (v, r) => r.status === v,
      render: (_, r) => <StatusBadge type={statusMap[r.status]}>{r.status}</StatusBadge> },
    { title: 'Client', dataIndex: 'remitter', width: 200, ellipsis: true, ...colSearch('remitter') },
    { title: 'Details', dataIndex: 'sourceDetails', ellipsis: true, ...colSearch('sourceDetails') },
    { title: 'Amount', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, width: 150, align: 'right' as const,
      render: (_, r) => <NswText style={{ color: nswTokens.status.error }}>-${r.amount.toLocaleString('en-AU', { minimumFractionDigits: 2 })}</NswText> },
  ];

  return (
    <ConfigProvider locale={enUS}>
    <ProConfigProvider intl={enUSIntl}>
    <PageShell selectedKey="reversals"
      breadcrumb={[{ label: 'Payment integrator' }, { label: 'Reports' }, { label: 'Reversals', active: true }]}
      title="Reversals"
      headerExtra={<Badge count={reversals.length} style={{ backgroundColor: nswTokens.status.error }} overflowCount={9999} />}
    >
      <NswProTable<Txn>
        columns={columns.map(col => ({ ...col, title: typeof col.title === 'string' ? <span style={{ whiteSpace: 'nowrap' }}>{col.title}</span> : col.title }))}
        dataSource={filtered} rowKey="key" search={false}
        headerTitle="Reversal Transactions"
        options={{ reload: true, density: true, setting: true }} defaultSize="middle"
        scroll={{ x: 1200 }}
        pagination={{ defaultPageSize: 50, showSizeChanger: true, pageSizeOptions: ['50','100','200'] }}
        toolbar={{ search: { placeholder: 'Search reversals...', allowClear: true, style: { width: 232 }, onSearch: (v: string) => setSearchText(v) } }}
      />
    </PageShell>

    <NswDrawer title={selected ? 'Reversal ' + selected.sourceReceiptId : ''} open={drawerOpen} onClose={() => setDrawerOpen(false)} width={480}>
      {selected && (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {[
            { label: 'Receipt date', value: selected.receiptDate },
            { label: 'Import date', value: selected.importDate },
            { label: 'Channel', value: selected.paymentMethod },
            { label: 'Client', value: selected.remitter },
            { label: 'Details', value: selected.sourceDetails },
            { label: 'Status', value: selected.status },
            { label: 'Amount', value: '-$' + selected.amount.toLocaleString('en-AU', { minimumFractionDigits: 2 }) },
          ].map((row) => (
            <div key={row.label} style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 48 }}>
              <div style={{ width: 120, flexShrink: 0, padding: '12px 16px', background: '#fafafa' }}><NswText strong>{row.label}</NswText></div>
              <div style={{ flex: 1, padding: '12px 16px', textAlign: 'right' }}>
                {row.label === 'Status' ? <StatusBadge type={statusMap[row.value]}>{row.value}</StatusBadge> :
                 row.label === 'Amount' ? <NswText style={{ color: nswTokens.status.error }}>{row.value}</NswText> :
                 <NswText>{row.value}</NswText>}
              </div>
            </div>
          ))}
        </div>
      )}
    </NswDrawer>
    </ProConfigProvider>
    </ConfigProvider>
  );
}

const meta: Meta = {
  title: 'Payment Integrator Demo/Reversals',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const Default: StoryObj = { render: () => <ReversalsPage /> };
