import { useState } from 'react';
import { Typography, Button, Input, Space, Timeline, Select, Card, Tabs } from 'antd';
import { SearchOutlined, SaveOutlined, CheckCircleOutlined } from '@ant-design/icons';
import StatusBadge from '../components/StatusBadge';
import ProTable from '@ant-design/pro-table';
import type { ProColumns } from '@ant-design/pro-table';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import { nswTokens } from '../theme';
import rawData from './transactions.json';

const { Text, Link } = Typography;

type AuditEntry = { time: string; action: string; user: string };
type Txn = {
  key: string; id: number; receiptDate: string; importDate: string;
  paymentMethod: string; sourceReceiptId: string; amount: number;
  sourceDetails: string; remitter: string; status: string; creditDebit: string;
  revenueType: string; returnPeriod: string; customerBsb: string; customerAccount: string;
  lastUpdated: string;
  audit: AuditEntry[];
};

const fmt = (iso: string) => { const d = new Date(iso); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear(); };
const now = () => { const d = new Date(); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); };
const statusOpts = ['Imported','Pending','Exported','Suspense','Error','Ready to export'];
const revTypes = ['Payroll Tax','Land Tax','Stamp Duty','Mineral Royalty','Parking Space Levy'];
const retPeriods = ['Q1 2024','Q2 2024','Q3 2024','Q4 2024','FY2024'];
const fmtAud = (v: number) => '$' + v.toLocaleString('en-AU', { minimumFractionDigits: 2 });
const toDtg = (d: Date) => {
  const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  return String(d.getDate()).padStart(2,'0') + months[d.getMonth()] + String(d.getFullYear()).slice(2) + ' ' + String(d.getHours()).padStart(2,'0') + String(d.getMinutes()).padStart(2,'0') + ' AEST';
};

const allTxns: Txn[] = (rawData as any[]).map((t: any, i: number) => ({
  key: String(t.id), id: t.id, receiptDate: fmt(t.receiptDate), importDate: fmt(t.importDate),
  paymentMethod: t.paymentMethod, sourceReceiptId: t.sourceReceiptId, amount: t.amount,
  sourceDetails: t.sourceDetails, remitter: t.remitter, status: statusOpts[i % statusOpts.length],
  creditDebit: t.creditDebit, customerBsb: t.customerBsb || '032-001', customerAccount: t.customerAccount || '****5678',
  revenueType: revTypes[i % revTypes.length], returnPeriod: retPeriods[i % retPeriods.length],
  lastUpdated: toDtg(new Date(t.importDate)),
  audit: [{ time: toDtg(new Date(t.importDate)), action: 'Imported from ' + t.paymentMethod, user: 'System' }],
}));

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

export default function ErrorResolution() {
  const [data, setData] = useState<Txn[]>(() => allTxns.filter(t => t.status === 'Error' || t.status === 'Suspense'));
  const [selected, setSelected] = useState<Txn | null>(null);
  const [editValues, setEditValues] = useState<Record<string, string>>({});
  const [dirty, setDirty] = useState(false);
  const [savedState, setSavedState] = useState<'idle' | 'updated' | 'saved'>('idle');

  const open = (r: Txn) => {
    setSelected(r);
    setEditValues({
      status: r.status, remitter: r.remitter, sourceDetails: r.sourceDetails,
      revenueType: r.revenueType, returnPeriod: r.returnPeriod,
      customerBsb: r.customerBsb, customerAccount: r.customerAccount,
      importDate: r.importDate, receiptDate: r.receiptDate,
      paymentMethod: r.paymentMethod, creditDebit: r.creditDebit,
    });
    setDirty(false);
    setSavedState('idle');
  };

  const handleUpdate = () => {
    setDirty(true);
    setSavedState('updated');
  };

  const handleSave = () => {
    if (!selected) return;
    const entry: AuditEntry = { time: toDtg(new Date()), action: 'Updated: status=' + editValues.status, user: 'demo@revenue.nsw.gov.au' };
    const updated = data.map(t => t.key === selected.key ? {
      ...t, status: editValues.status, remitter: editValues.remitter,
      sourceDetails: editValues.sourceDetails, revenueType: editValues.revenueType,
      returnPeriod: editValues.returnPeriod,
      importDate: editValues.importDate, receiptDate: editValues.receiptDate,
      paymentMethod: editValues.paymentMethod, creditDebit: editValues.creditDebit,
      lastUpdated: toDtg(new Date()),
      audit: [...t.audit, entry],
    } : t);
    setData(updated);
    setSelected(updated.find(t => t.key === selected.key)!);
    setDirty(false);
    setSavedState('saved');
    setTimeout(() => setSavedState('idle'), 3000);
  };

  const columns: ProColumns<Txn>[] = [
    { title: 'Status', dataIndex: 'status', width: 120, fixed: 'left',
      filters: [{ text: 'Error', value: 'Error' }, { text: 'Suspense', value: 'Suspense' }],
      onFilter: (v, r) => r.status === v,
      render: (_, r) => <StatusBadge status={r.status} /> },
    { title: 'Receipt date', dataIndex: 'receiptDate', sorter: true, width: 110 },
    { title: 'Channel', dataIndex: 'paymentMethod', width: 120 },
    { title: 'Transaction ID', dataIndex: 'sourceReceiptId', width: 140, ...colSearch('sourceReceiptId'),
      render: (_, r) => <Link onClick={() => open(r)} style={{ color: nswTokens.brand.dark }}>{r.sourceReceiptId}</Link> },
    { title: 'Client', dataIndex: 'remitter', width: 180, ellipsis: true, ...colSearch('remitter') },
    { title: 'Amount', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, width: 130, align: 'right',
      render: (_, r) => fmtAud(r.amount) },
    { title: 'Last updated', dataIndex: 'lastUpdated', width: 170, sorter: true },
  ];

  const readOnlyFields = [
    { label: 'Transaction ID', value: selected?.sourceReceiptId },
    { label: 'Amount', value: selected ? fmtAud(selected.amount) : '' },
    { label: 'Bank BSB', value: selected?.customerBsb },
    { label: 'Bank account', value: selected?.customerAccount },
  ];

  const editableFields = [
    { label: 'Status', key: 'status', type: 'select', options: statusOpts },
    { label: 'Import date', key: 'importDate', type: 'text' },
    { label: 'Receipt date', key: 'receiptDate', type: 'text' },
    { label: 'Channel', key: 'paymentMethod', type: 'text' },
    { label: 'Credit/Debit', key: 'creditDebit', type: 'select', options: ['CREDIT', 'DEBIT'] },
    { label: 'Client', key: 'remitter', type: 'text' },
    { label: 'Details', key: 'sourceDetails', type: 'text' },
    { label: 'Revenue type', key: 'revenueType', type: 'select', options: revTypes },
    { label: 'Return period', key: 'returnPeriod', type: 'select', options: retPeriods },
  ];

  return (
    <ProConfigProvider intl={enUSIntl}>
      <>
        <div style={{ background: '#fff', padding: '16px 24px', borderBottom: '1px solid #f0f0f0' }}>
          <Text type="secondary" style={{ fontSize: 14 }}>Payment integrator / Operations / </Text>
          <Text style={{ fontSize: 14 }}>Error resolution</Text>
          <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: 20 }}>Error resolution</Text></div>
        </div>
        <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
          {/* Left: Table */}
          <div style={{ flex: selected ? '0 0 65%' : '1', overflow: 'auto', padding: 16 }}>
            <ProTable<Txn>
              columns={columns.map(col => ({ ...col, title: typeof col.title === 'string' ? <span style={{ whiteSpace: 'nowrap' }}>{col.title}</span> : col.title }))}
              dataSource={data} rowKey="key" search={false} headerTitle="Transactions"
              options={{ reload: true, density: true, setting: true }} defaultSize="small"
              scroll={{ x: 800 }} pagination={{ defaultPageSize: 20, showSizeChanger: true }}
              onRow={(record) => ({
                onClick: () => open(record),
                style: { cursor: 'pointer', background: selected?.key === record.key ? nswTokens.brand.light : undefined },
              })}
            />
          </div>

          {/* Right: Detail panel */}
          {selected && (
            <div style={{ flex: '0 0 35%', overflow: 'hidden', background: '#fff', display: 'flex', flexDirection: 'column', height: '100%', borderLeft: '1px solid #f0f0f0' }}>
              <div style={{ padding: '16px 24px', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                <Text strong style={{ fontSize: 16 }}>Transaction {selected.sourceReceiptId}</Text>
                <Space>
                  <Button onClick={() => { setSelected(null); setSavedState('idle'); }}>Close</Button>
                  {savedState === 'saved' ? (
                    <Button type="primary" icon={<CheckCircleOutlined />} style={{ background: nswTokens.status.success, borderColor: nswTokens.status.success }}>Saved</Button>
                  ) : dirty ? (
                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>Save</Button>
                  ) : null}
                </Space>
              </div>
              <div style={{ flex: 1, overflow: 'auto' }}>
                <Tabs defaultActiveKey="details" style={{ padding: '0 24px' }} items={[
                  { key: 'details', label: 'Details', children: (
                    <div style={{ paddingBottom: 24 }}>
                      {/* Read-only fields */}
                      {readOnlyFields.map((f) => (
                        <div key={f.label} style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 44 }}>
                          <div style={{ width: 130, flexShrink: 0, padding: '10px 0', }}><Text strong style={{ fontSize: 13 }}>{f.label}</Text></div>
                          <div style={{ flex: 1, padding: '10px 0', textAlign: 'right' }}><Text>{f.value}</Text></div>
                        </div>
                      ))}
                      {/* Editable fields */}
                      {editableFields.map((f) => (
                        <div key={f.label} style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 44, alignItems: 'center' }}>
                          <div style={{ width: 130, flexShrink: 0, padding: '10px 0' }}><Text strong style={{ fontSize: 13 }}>{f.label}</Text></div>
                          <div style={{ flex: 1, padding: '6px 0', textAlign: 'right' }}>
                            {f.type === 'select' ? (
                              <Select value={editValues[f.key]} onChange={(v) => { setEditValues(p => ({ ...p, [f.key]: v })); setDirty(true); setSavedState('updated'); }}
                                style={{ width: '100%' }} options={f.options!.map(o => ({ label: o, value: o }))} />
                            ) : (
                              <Input value={editValues[f.key]} onChange={(e) => { setEditValues(p => ({ ...p, [f.key]: e.target.value })); setDirty(true); setSavedState('updated'); }} />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )},
                  { key: 'activity', label: 'Activity Log', children: (
                    <div style={{ paddingTop: 16, paddingBottom: 24 }}>
                      <Timeline
                        items={selected.audit.slice().reverse().map((a) => ({
                          color: a.user === 'System' ? 'blue' : 'green',
                          children: (
                            <div>
                              <Text style={{ fontSize: 13 }}>{a.action}</Text>
                              <br />
                              <Text type="secondary" style={{ fontSize: 12 }}>{a.time} — {a.user}</Text>
                            </div>
                          ),
                        }))}
                      />
                    </div>
                  )},
                  { key: 'tools', label: 'Tools', children: (
                    <div style={{ paddingTop: 16, paddingBottom: 24 }}>
                      <Text type="secondary">No tools available for this transaction.</Text>
                    </div>
                  )},
                ]} />
              </div>
            </div>
          )}
        </div>
      </>
    </ProConfigProvider>
  );
}
