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
  paymentMethod: string; sourceReceiptId: string; customerBsb: string;
  customerAccount: string; amount: number; sourceDetails: string;
  remitter: string; revenueType: string; returnPeriod: string;
  status: string; creditDebit: string; transactionType: string;
};

const fmt = (iso: string) => { const d = new Date(iso); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear(); };
const statusOpts = ['Imported','Pending','Exported','Suspense','Error'];
const revTypes = ['Payroll Tax','Land Tax','Stamp Duty','Mineral Royalty','Parking Space Levy',''];
const retPeriods = ['Q1 2024','Q2 2024','Q3 2024','Q4 2024','FY2024',''];
const statusColor: Record<string,string> = { Imported:'default', Pending:'warning', Exported:'success', Suspense:'error', Error:'error' };

const transactions: Txn[] = (rawData as any[]).map((t:any,i:number) => ({
  key: String(t.id), id: t.id, receiptDate: fmt(t.receiptDate), importDate: fmt(t.importDate),
  paymentMethod: t.paymentMethod, sourceReceiptId: t.sourceReceiptId, customerBsb: t.customerBsb,
  customerAccount: t.customerAccount, amount: t.amount, sourceDetails: t.sourceDetails,
  remitter: t.remitter, revenueType: revTypes[i%revTypes.length], returnPeriod: retPeriods[i%retPeriods.length],
  status: statusOpts[i%statusOpts.length], creditDebit: t.creditDebit, transactionType: t.transactionType,
}));

const colSearch = (dataIndex: keyof Txn): Partial<ProColumns<Txn>> => ({
  filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
    <div style={{ padding: 8 }}>
      <Input placeholder={'Search ' + String(dataIndex)} value={selectedKeys[0]} onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])} onPressEnter={() => confirm()} style={{ marginBottom: 8, display: 'block' }} />
      <Space><Button type="primary" onClick={() => confirm()} icon={<SearchOutlined />} size="small" style={{ width: 90 }}>Search</Button><Button onClick={() => { clearFilters?.(); confirm(); }} size="small" style={{ width: 90 }}>Reset</Button></Space>
    </div>
  ),
  filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? nswTokens.brand.supplementary : undefined }} />,
  onFilter: (value, record) => String(record[dataIndex]).toLowerCase().includes(String(value).toLowerCase()),
});

const uv = (field: keyof Txn) => [...new Set(transactions.map((t) => String(t[field])))].sort().map((v) => ({ text: v, value: v }));

export default function TransactionList() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selected, setSelected] = useState<Txn | null>(null);
  const [searchText, setSearchText] = useState('');

  const filtered = searchText ? transactions.filter((t) => Object.values(t).some((v) => String(v).toLowerCase().includes(searchText.toLowerCase()))) : transactions;

  const open = (r: Txn) => { setSelected(r); setDrawerOpen(true); };

  const columns: ProColumns<Txn>[] = [
    { title: 'Receipt date', dataIndex: 'receiptDate', sorter: true, width: 120, defaultSortOrder: 'descend' },
    { title: 'Import date', dataIndex: 'importDate', sorter: true, width: 120 },
    { title: 'Channel', dataIndex: 'paymentMethod', width: 130, filters: uv('paymentMethod'), onFilter: (v, r) => r.paymentMethod === v },
    { title: 'Transaction ID', dataIndex: 'sourceReceiptId', width: 145, sorter: true, ...colSearch('sourceReceiptId'),
      render: (_, r) => <Link onClick={() => open(r)} style={{ color: nswTokens.brand.dark }}>{r.sourceReceiptId}</Link> },
    { title: 'Status', dataIndex: 'status', width: 110, filters: statusOpts.map(s => ({ text: s, value: s })), onFilter: (v, r) => r.status === v,
      render: (_, r) => <StatusBadge status={r.status} /> },
    { title: 'Client ID', dataIndex: 'remitter', width: 200, sorter: true, ellipsis: true, ...colSearch('remitter'),
      render: (_, r) => <Link onClick={() => open(r)} style={{ color: nswTokens.brand.dark }}>{r.remitter}</Link> },
    { title: 'Amount', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, width: 150, align: 'right', ...colSearch('amount'),
      render: (_, r) => '$' + r.amount.toLocaleString('en-AU', { minimumFractionDigits: 2 }) },
    { title: 'Bank BSB', dataIndex: 'customerBsb', width: 110 },
    { title: 'Bank Account', dataIndex: 'customerAccount', width: 130 },
    { title: 'Invoice/Details', dataIndex: 'sourceDetails', width: 280, sorter: true, ellipsis: true, ...colSearch('sourceDetails') },
    { title: 'Revenue Type', dataIndex: 'revenueType', width: 150, filters: revTypes.filter(Boolean).map(r => ({ text: r, value: r })), onFilter: (v, r) => r.revenueType === v },
    { title: 'Return Period', dataIndex: 'returnPeriod', width: 130 },
    { title: 'Credit/Debit', dataIndex: 'creditDebit', width: 115, filters: [{ text: 'CREDIT', value: 'CREDIT' }, { text: 'DEBIT', value: 'DEBIT' }], onFilter: (v, r) => r.creditDebit === v,
      render: (_, r) => <Badge status={r.creditDebit === 'CREDIT' ? 'success' : 'error'} text={r.creditDebit} /> },
  ];

  return (
    <ProConfigProvider intl={enUSIntl}>
      <>
        <div style={{ background: '#fff', padding: '16px 24px', borderBottom: '1px solid #f0f0f0' }}>
          <Text type="secondary" style={{ fontSize: 14 }}>Payment integrator / Reports / </Text>
          <Text style={{ fontSize: 14 }}>Transactions</Text>
          <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: 20 }}>Transactions</Text></div>
        </div>
        <div style={{ padding: 16 }}>
        <ProTable<Txn>
          columns={columns.map(col => ({ ...col, title: typeof col.title === 'string' ? <span style={{ whiteSpace: 'nowrap' }}>{col.title}</span> : col.title }))}
          dataSource={filtered}
          rowKey="key"
          search={false}
          dateFormatter="string"
          headerTitle="Transactions"
          options={{ reload: true, density: true, setting: true, fullScreen: true }}
          defaultSize="middle"
          columnsState={{ persistenceType: 'localStorage', persistenceKey: 'pi-txn-cols' }}
          scroll={{ x: 2200 }}
          pagination={{ defaultPageSize: 50, showSizeChanger: true, showQuickJumper: true, pageSizeOptions: ['50','100','200','500'] }}
          toolbar={{ search: { placeholder: 'Search transactions...', allowClear: true, style: { width: 232 }, onSearch: (v: string) => setSearchText(v) } }}
        />
      </div>

      <Drawer title={selected ? 'Transaction no. ' + selected.sourceReceiptId : ''} open={drawerOpen} onClose={() => setDrawerOpen(false)} width={480}
        footer={<div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}><Button onClick={() => setDrawerOpen(false)}>Cancel</Button><Button type="primary" onClick={() => setDrawerOpen(false)}>Update</Button></div>}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {[
              { label: 'Import date', value: selected.importDate },
              { label: 'Receipt date', value: selected.receiptDate },
              { label: 'Revenue type', value: selected.revenueType },
              { label: 'Channel', value: selected.paymentMethod },
              { label: 'Client ref', value: selected.remitter },
              { label: 'Invoice no.', value: selected.sourceDetails },
              { label: 'Status', value: selected.status },
              { label: 'Amount', value: '$' + selected.amount.toLocaleString('en-AU', { minimumFractionDigits: 2 }) },
            ].map((row) => (
              <div key={row.label} style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 48 }}>
                <div style={{ width: 130, flexShrink: 0, padding: '12px 16px', background: '#fafafa', display: 'flex', alignItems: 'center' }}><Text strong>{row.label}</Text></div>
                <div style={{ flex: 1, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                  {row.label === 'Status' ? <StatusBadge status={row.value} /> : <Text>{row.value}</Text>}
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
