import { useState } from 'react';
import { Typography, Badge, Drawer, Button, Input, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import StatusBadge from '../components/StatusBadge';
import ProTable from '@ant-design/pro-table';
import type { ProColumns } from '@ant-design/pro-table';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import { nswTokens } from '../theme';
import rawData from './transactions.json';

const { Text, Link } = Typography;

type Txn = {
  key: string; id: number; receiptDate: string; importDate: string;
  paymentMethod: string; sourceReceiptId: string; amount: number;
  sourceDetails: string; remitter: string; status: string; creditDebit: string;
};

const fmt = (iso: string) => { const d = new Date(iso); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear(); };
const statusOpts = ['Imported','Pending','Exported','Suspense','Error'];
const statusBadge: Record<string,any> = { Imported:'default', Pending:'warning', Exported:'success', Suspense:'error', Error:'error' };

/* Filter to only reversals — DEBIT transactions or returns */
const reversals: Txn[] = (rawData as any[])
  .map((t:any,i:number) => ({
    key: String(t.id), id: t.id, receiptDate: fmt(t.receiptDate), importDate: fmt(t.importDate),
    paymentMethod: t.paymentMethod, sourceReceiptId: t.sourceReceiptId, amount: t.amount,
    sourceDetails: t.sourceDetails, remitter: t.remitter, status: statusOpts[i%statusOpts.length], creditDebit: t.creditDebit,
  }))
  .filter(t => t.creditDebit === 'DEBIT');

const colSearch = (dataIndex: keyof Txn): Partial<ProColumns<Txn>> => ({
  filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
    <div style={{ padding: 8 }}>
      <Input placeholder="Search" value={selectedKeys[0]} onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])} onPressEnter={() => confirm()} style={{ marginBottom: 8, display: 'block' }} />
      <Space><Button type="primary" onClick={() => confirm()} icon={<SearchOutlined />} size="small">Search</Button><Button onClick={() => { clearFilters?.(); confirm(); }} size="small">Reset</Button></Space>
    </div>
  ),
  filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? nswTokens.brand.supplementary : undefined }} />,
  onFilter: (value, record) => String(record[dataIndex]).toLowerCase().includes(String(value).toLowerCase()),
});

const uv = (field: keyof Txn) => [...new Set(reversals.map((t) => String(t[field])))].sort().map((v) => ({ text: v, value: v }));

export default function Reversals() {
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
      render: (_, r) => <Link onClick={() => open(r)} style={{ color: nswTokens.brand.dark }}>{r.sourceReceiptId}</Link> },
    { title: 'Status', dataIndex: 'status', width: 110,
      filters: statusOpts.map(s => ({ text: s, value: s })), onFilter: (v, r) => r.status === v,
      render: (_, r) => <StatusBadge status={r.status} /> },
    { title: 'Client', dataIndex: 'remitter', width: 200, ellipsis: true, ...colSearch('remitter') },
    { title: 'Details', dataIndex: 'sourceDetails', ellipsis: true, ...colSearch('sourceDetails') },
    { title: 'Amount', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, width: 150, align: 'right',
      render: (_, r) => <Text style={{ color: nswTokens.status.error }}>-${r.amount.toLocaleString('en-AU', { minimumFractionDigits: 2 })}</Text> },
  ];

  return (
    <ProConfigProvider intl={enUSIntl}>
      <>
        <div style={{ background: '#fff', padding: '16px 24px', borderBottom: '1px solid #f0f0f0' }}>
          <Text type="secondary" style={{ fontSize: 14 }}>Payment integrator / Reports / </Text>
          <Text style={{ fontSize: 14 }}>Reversals</Text>
          <div style={{ marginTop: 8 }}>
            <Text strong style={{ fontSize: 20 }}>Reversals</Text>
            <Badge count={reversals.length} style={{ backgroundColor: nswTokens.status.error, marginLeft: 12 }} overflowCount={9999} />
          </div>
        </div>
        <div style={{ padding: 16 }}>
          <ProTable<Txn>
            columns={columns.map(col => ({ ...col, title: typeof col.title === 'string' ? <span style={{ whiteSpace: 'nowrap' }}>{col.title}</span> : col.title }))}
            dataSource={filtered}
            rowKey="key"
            search={false}
            headerTitle="Reversal Transactions"
            options={{ reload: true, density: true, setting: true }}
            defaultSize="middle"
            scroll={{ x: 1200 }}
            pagination={{ defaultPageSize: 50, showSizeChanger: true, pageSizeOptions: ['50','100','200'] }}
            toolbar={{ search: { placeholder: 'Search reversals...', allowClear: true, style: { width: 232 }, onSearch: (v: string) => setSearchText(v) } }}
          />
        </div>
        <Drawer title={selected ? 'Reversal ' + selected.sourceReceiptId : ''} open={drawerOpen} onClose={() => setDrawerOpen(false)} width={480}>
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
                  <div style={{ width: 120, flexShrink: 0, padding: '12px 16px', background: '#fafafa' }}><Text strong>{row.label}</Text></div>
                  <div style={{ flex: 1, padding: '12px 16px', textAlign: 'right' }}>
                    {row.label === 'Status' ? <StatusBadge status={row.value} /> :
                     row.label === 'Amount' ? <Text style={{ color: nswTokens.status.error }}>{row.value}</Text> :
                     <Text>{row.value}</Text>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Drawer>
      </>
    </ProConfigProvider>
  );
}
