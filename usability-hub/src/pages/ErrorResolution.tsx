import { useState } from 'react';
import { Typography, Badge, Drawer, Button, Input, Space, Modal, Timeline, Select, message } from 'antd';
import { SearchOutlined, SaveOutlined } from '@ant-design/icons';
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
  audit: AuditEntry[];
};

const fmt = (iso: string) => { const d = new Date(iso); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear(); };
const now = () => { const d = new Date(); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); };
const statusOpts = ['Imported','Pending','Exported','Suspense','Error'];
const statusBadge: Record<string,any> = { Imported:'default', Pending:'warning', Exported:'success', Suspense:'error', Error:'error' };

const allTxns: Txn[] = (rawData as any[]).map((t:any,i:number) => ({
  key: String(t.id), id: t.id, receiptDate: fmt(t.receiptDate), importDate: fmt(t.importDate),
  paymentMethod: t.paymentMethod, sourceReceiptId: t.sourceReceiptId, amount: t.amount,
  sourceDetails: t.sourceDetails, remitter: t.remitter, status: statusOpts[i%statusOpts.length], creditDebit: t.creditDebit,
  audit: [{ time: fmt(t.importDate) + ' 06:45', action: 'Imported from ' + t.paymentMethod, user: 'System' }],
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
          ...t,
          status: editValues.status,
          remitter: editValues.remitter,
          sourceDetails: editValues.sourceDetails,
          amount: parseFloat(editValues.amount) || t.amount,
          audit: [...t.audit, entry],
        } : t);
        setData(updated);
        const updatedTxn = updated.find(t => t.key === selected.key)!;
        setSelected(updatedTxn);
        message.success('Transaction updated');
      },
    });
  };

  const columns: ProColumns<Txn>[] = [
    { title: 'Status', dataIndex: 'status', width: 120, fixed: 'left',
      filters: [{ text: 'Error', value: 'Error' }, { text: 'Suspense', value: 'Suspense' }],
      onFilter: (v, r) => r.status === v,
      render: (_, r) => <StatusBadge status={r.status} /> },
    { title: 'Receipt date', dataIndex: 'receiptDate', sorter: true, width: 120 },
    { title: 'Import date', dataIndex: 'importDate', sorter: true, width: 120 },
    { title: 'Channel', dataIndex: 'paymentMethod', width: 130 },
    { title: 'Transaction ID', dataIndex: 'sourceReceiptId', width: 145, ...colSearch('sourceReceiptId'),
      render: (_, r) => <Link onClick={() => open(r)} style={{ color: nswTokens.brand.dark }}>{r.sourceReceiptId}</Link> },
    { title: 'Client', dataIndex: 'remitter', width: 200, ellipsis: true, ...colSearch('remitter'),
      render: (_, r) => <Link onClick={() => open(r)} style={{ color: nswTokens.brand.dark }}>{r.remitter}</Link> },
    { title: 'Details', dataIndex: 'sourceDetails', ellipsis: true, ...colSearch('sourceDetails') },
    { title: 'Amount', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, width: 150, align: 'right',
      render: (_, r) => '$' + r.amount.toLocaleString('en-AU', { minimumFractionDigits: 2 }) },
  ];

  return (
    <ProConfigProvider intl={enUSIntl}>
      <>
        <div style={{ background: '#fff', padding: '16px 24px', borderBottom: '1px solid #f0f0f0' }}>
          <Text type="secondary" style={{ fontSize: 14 }}>Payment integrator / Operations / </Text>
          <Text style={{ fontSize: 14 }}>Error resolution</Text>
          <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: 20 }}>Error resolution</Text></div>
        </div>
        <div style={{ padding: 16 }}>
          <ProTable<Txn>
            columns={columns.map(col => ({ ...col, title: typeof col.title === 'string' ? <span style={{ whiteSpace: 'nowrap' }}>{col.title}</span> : col.title }))}
            dataSource={data}
            rowKey="key"
            search={false}
            headerTitle="Transactions"
            options={{ reload: true, density: true, setting: true }}
            defaultSize="middle"
            scroll={{ x: 1200 }}
            pagination={{ defaultPageSize: 20, showSizeChanger: true }}
          />
        </div>

        <Drawer
          title={selected ? 'Transaction ' + selected.sourceReceiptId : ''}
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          width={520}
          footer={
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <Button onClick={() => setDrawerOpen(false)}>Cancel</Button>
              <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>Save changes</Button>
            </div>
          }
        >
          {selected && (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', marginBottom: 24 }}>
                {[
                  { label: 'Import date', value: selected.importDate, editable: false },
                  { label: 'Receipt date', value: selected.receiptDate, editable: false },
                  { label: 'Channel', value: selected.paymentMethod, editable: false },
                  { label: 'Credit/Debit', value: selected.creditDebit, editable: false },
                ].map((row) => (
                  <div key={row.label} style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 48 }}>
                    <div style={{ width: 120, flexShrink: 0, padding: '12px 16px', background: '#fafafa' }}><Text strong>{row.label}</Text></div>
                    <div style={{ flex: 1, padding: '12px 16px', textAlign: 'right' }}><Text>{row.value}</Text></div>
                  </div>
                ))}
                {/* Editable fields */}
                <div style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 48 }}>
                  <div style={{ width: 120, flexShrink: 0, padding: '12px 16px', background: '#fafafa' }}><Text strong>Status</Text></div>
                  <div style={{ flex: 1, padding: '8px 16px', textAlign: 'right' }}>
                    <Select value={editValues.status} onChange={(v) => setEditValues(p => ({ ...p, status: v }))} style={{ width: 160 }}
                      options={statusOpts.map(s => ({ label: s, value: s }))} />
                  </div>
                </div>
                <div style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 48 }}>
                  <div style={{ width: 120, flexShrink: 0, padding: '12px 16px', background: '#fafafa' }}><Text strong>Client</Text></div>
                  <div style={{ flex: 1, padding: '8px 16px' }}>
                    <Input value={editValues.remitter} onChange={(e) => setEditValues(p => ({ ...p, remitter: e.target.value }))} />
                  </div>
                </div>
                <div style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 48 }}>
                  <div style={{ width: 120, flexShrink: 0, padding: '12px 16px', background: '#fafafa' }}><Text strong>Details</Text></div>
                  <div style={{ flex: 1, padding: '8px 16px' }}>
                    <Input value={editValues.sourceDetails} onChange={(e) => setEditValues(p => ({ ...p, sourceDetails: e.target.value }))} />
                  </div>
                </div>
                <div style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 48 }}>
                  <div style={{ width: 120, flexShrink: 0, padding: '12px 16px', background: '#fafafa' }}><Text strong>Amount</Text></div>
                  <div style={{ flex: 1, padding: '8px 16px' }}>
                    <Input value={editValues.amount} onChange={(e) => setEditValues(p => ({ ...p, amount: e.target.value }))} prefix="$" />
                  </div>
                </div>
              </div>

              {/* Audit timeline */}
              <Text strong style={{ fontSize: 14, display: 'block', marginBottom: 12 }}>Activity log</Text>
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
            </>
          )}
        </Drawer>
      </>
    </ProConfigProvider>
  );
}
