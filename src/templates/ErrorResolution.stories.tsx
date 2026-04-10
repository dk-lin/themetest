import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ConfigProvider, Input, Space, Modal, message, Select } from 'antd';
import enUS from 'antd/locale/en_US';
import { SearchOutlined, SaveOutlined } from '@ant-design/icons';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import type { ProColumns } from '../components/NswProTable';
import { NswProTable } from '../components/NswProTable';
import { NswDrawer } from '../components/NswDrawer';
import { NswButton } from '../components/NswButton';
import { NswTimeline } from '../components/NswTimeline';
import { StatusBadge } from '../components/StatusBadge';
import type { StatusType } from '../components/StatusBadge';
import { NswText } from '../components/NswTypography';
import { nswTokens } from '../theme';
import rawData from './import-transactions-500.json';
import PageShell from './_shared/PageShell';

type AuditEntry = { time: string; action: string; user: string };
type Txn = {
  key: string; id: number; receiptDate: string; importDate: string;
  paymentMethod: string; sourceReceiptId: string; amount: number;
  sourceDetails: string; remitter: string; status: string; creditDebit: string;
  audit: AuditEntry[];
};

const fmt = (iso: string) => { const d = new Date(iso); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear(); };
const now = () => { const d = new Date(); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); };
const statusOpts = ['Imported','Pending','Exported','Suspense','Error'];
const statusMap: Record<string, StatusType> = { Imported: 'pending', Pending: 'warning', Exported: 'success', Suspense: 'error', Error: 'error' };

const allTxns: Txn[] = (rawData as any[]).map((t: any, i: number) => ({
  key: String(t.id), id: t.id, receiptDate: fmt(t.receiptDate), importDate: fmt(t.importDate),
  paymentMethod: t.paymentMethod, sourceReceiptId: t.sourceReceiptId, amount: t.amount,
  sourceDetails: t.sourceDetails, remitter: t.remitter, status: statusOpts[i % statusOpts.length], creditDebit: t.creditDebit,
  audit: [{ time: fmt(t.importDate) + ' 06:45', action: 'Imported from ' + t.paymentMethod, user: 'System' }],
}));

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

function ErrorResolutionPage() {
  const [data, setData] = useState<Txn[]>(() => allTxns.filter(t => t.status === 'Error' || t.status === 'Suspense'));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selected, setSelected] = useState<Txn | null>(null);
  const [editValues, setEditValues] = useState<Record<string, string>>({});

  const open = (r: Txn) => {
    setSelected(r);
    setEditValues({ status: r.status, remitter: r.remitter, sourceDetails: r.sourceDetails, amount: String(r.amount) });
    setDrawerOpen(true);
  };

  const handleSave = () => {
    if (!selected) return;
    Modal.confirm({
      title: 'Confirm changes',
      content: 'Save changes to transaction ' + selected.sourceReceiptId + '?',
      okText: 'Save',
      onOk: () => {
        const entry: AuditEntry = { time: now(), action: 'Updated: status=' + editValues.status + ', amount=' + editValues.amount, user: 'demo@revenue.nsw.gov.au' };
        const updated = data.map(t => t.key === selected.key ? {
          ...t, status: editValues.status, remitter: editValues.remitter,
          sourceDetails: editValues.sourceDetails, amount: parseFloat(editValues.amount) || t.amount,
          audit: [...t.audit, entry],
        } : t);
        setData(updated);
        setSelected(updated.find(t => t.key === selected.key)!);
        message.success('Transaction updated');
      },
    });
  };

  const columns: ProColumns<Txn>[] = [
    { title: 'Status', dataIndex: 'status', width: 120, fixed: 'left',
      filters: [{ text: 'Error', value: 'Error' }, { text: 'Suspense', value: 'Suspense' }],
      onFilter: (v, r) => r.status === v,
      render: (_, r) => <StatusBadge type={statusMap[r.status]}>{r.status}</StatusBadge> },
    { title: 'Receipt date', dataIndex: 'receiptDate', sorter: true, width: 120 },
    { title: 'Import date', dataIndex: 'importDate', sorter: true, width: 120 },
    { title: 'Channel', dataIndex: 'paymentMethod', width: 130 },
    { title: 'Transaction ID', dataIndex: 'sourceReceiptId', width: 145, ...colSearch('sourceReceiptId'),
      render: (_, r) => <a onClick={() => open(r)} style={{ color: nswTokens.brand.dark, cursor: 'pointer' }}>{r.sourceReceiptId}</a> },
    { title: 'Client', dataIndex: 'remitter', width: 200, ellipsis: true, ...colSearch('remitter'),
      render: (_, r) => <a onClick={() => open(r)} style={{ color: nswTokens.brand.dark, cursor: 'pointer' }}>{r.remitter}</a> },
    { title: 'Details', dataIndex: 'sourceDetails', ellipsis: true, ...colSearch('sourceDetails') },
    { title: 'Amount', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, width: 150, align: 'right' as const,
      render: (_, r) => '$' + r.amount.toLocaleString('en-AU', { minimumFractionDigits: 2 }) },
  ];

  return (
    <ConfigProvider locale={enUS}>
    <ProConfigProvider intl={enUSIntl}>
    <PageShell selectedKey="error-resolution" breadcrumb={[{ label: 'Payment integrator' }, { label: 'Operations' }, { label: 'Error resolution', active: true }]} title="Error resolution">
      <NswProTable<Txn>
        columns={columns.map(col => ({ ...col, title: typeof col.title === 'string' ? <span style={{ whiteSpace: 'nowrap' }}>{col.title}</span> : col.title }))}
        dataSource={data} rowKey="key" search={false} headerTitle="Transactions"
        options={{ reload: true, density: true, setting: true }} defaultSize="middle"
        scroll={{ x: 1200 }} pagination={{ defaultPageSize: 20, showSizeChanger: true }}
      />
    </PageShell>

    <NswDrawer title={selected ? 'Transaction ' + selected.sourceReceiptId : ''} open={drawerOpen} onClose={() => setDrawerOpen(false)} width={520}
      footer={<div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <NswButton variant="secondary" onClick={() => setDrawerOpen(false)}>Cancel</NswButton>
        <NswButton variant="primary" icon={<SaveOutlined />} onClick={handleSave}>Save changes</NswButton>
      </div>}>
      {selected && (<>
        <div style={{ display: 'flex', flexDirection: 'column', marginBottom: 24 }}>
          {[
            { label: 'Import date', value: selected.importDate },
            { label: 'Receipt date', value: selected.receiptDate },
            { label: 'Channel', value: selected.paymentMethod },
            { label: 'Credit/Debit', value: selected.creditDebit },
          ].map((row) => (
            <div key={row.label} style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 48 }}>
              <div style={{ width: 120, flexShrink: 0, padding: '12px 16px', background: '#fafafa' }}><NswText strong>{row.label}</NswText></div>
              <div style={{ flex: 1, padding: '12px 16px', textAlign: 'right' }}><NswText>{row.value}</NswText></div>
            </div>
          ))}
          <div style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 48 }}>
            <div style={{ width: 120, flexShrink: 0, padding: '12px 16px', background: '#fafafa' }}><NswText strong>Status</NswText></div>
            <div style={{ flex: 1, padding: '8px 16px', textAlign: 'right' }}>
              <Select value={editValues.status} onChange={(v) => setEditValues(p => ({ ...p, status: v }))} style={{ width: 160 }} options={statusOpts.map(s => ({ label: s, value: s }))} />
            </div>
          </div>
          <div style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 48 }}>
            <div style={{ width: 120, flexShrink: 0, padding: '12px 16px', background: '#fafafa' }}><NswText strong>Client</NswText></div>
            <div style={{ flex: 1, padding: '8px 16px' }}><Input value={editValues.remitter} onChange={(e) => setEditValues(p => ({ ...p, remitter: e.target.value }))} /></div>
          </div>
          <div style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 48 }}>
            <div style={{ width: 120, flexShrink: 0, padding: '12px 16px', background: '#fafafa' }}><NswText strong>Details</NswText></div>
            <div style={{ flex: 1, padding: '8px 16px' }}><Input value={editValues.sourceDetails} onChange={(e) => setEditValues(p => ({ ...p, sourceDetails: e.target.value }))} /></div>
          </div>
          <div style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 48 }}>
            <div style={{ width: 120, flexShrink: 0, padding: '12px 16px', background: '#fafafa' }}><NswText strong>Amount</NswText></div>
            <div style={{ flex: 1, padding: '8px 16px' }}><Input value={editValues.amount} onChange={(e) => setEditValues(p => ({ ...p, amount: e.target.value }))} prefix="$" /></div>
          </div>
        </div>
        <NswText strong style={{ fontSize: 14, display: 'block', marginBottom: 12 }}>Activity log</NswText>
        <NswTimeline items={selected.audit.slice().reverse().map((a) => ({
          color: a.user === 'System' ? 'blue' : 'green',
          children: (<div><NswText style={{ fontSize: 13 }}>{a.action}</NswText><br /><NswText type="secondary" style={{ fontSize: 12 }}>{a.time} — {a.user}</NswText></div>),
        }))} />
      </>)}
    </NswDrawer>
    </ProConfigProvider>
    </ConfigProvider>
  );
}

const meta: Meta = {
  title: 'Payment Integrator Demo/Error Resolution',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const Default: StoryObj = { render: () => <ErrorResolutionPage /> };
