import { useState, useMemo } from 'react';
import { Typography, Button, Input, Space, Timeline, Select, Tabs, Alert, Checkbox, Table, Breadcrumb } from 'antd';
import { SaveOutlined, CheckCircleOutlined, ArrowLeftOutlined, RightOutlined } from '@ant-design/icons';
import StatusBadge from '../components/StatusBadge';
import ProTable from '@ant-design/pro-table';
import type { ProColumns } from '@ant-design/pro-table';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import { nswTokens, pageHeader, splitBorder } from '../theme';
import rawData from './transactions.json';

const { Text, Link } = Typography;

type AuditEntry = { time: string; action: string; user: string };
type Txn = {
  key: string; id: number; receiptDate: string; importDate: string;
  paymentMethod: string; sourceReceiptId: string; amount: number;
  sourceDetails: string; remitter: string; status: string; creditDebit: string;
  revenueType: string; returnPeriod: string; lastUpdated: string;
  audit: AuditEntry[];
};

const fmt = (iso: string) => { const d = new Date(iso); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear(); };
const statusOpts = ['Imported','Pending','Exported','Suspense','Error','Ready to export'];
const revTypes = ['Payroll Tax','Land Tax','Stamp Duty','Mineral Royalty','Parking Space Levy','Gaming & Wagering','Health Insurance Levy','Emergency Services Levy','Fines & Penalties','Other'];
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
  creditDebit: t.creditDebit, revenueType: revTypes[i % revTypes.length], returnPeriod: retPeriods[i % retPeriods.length],
  lastUpdated: toDtg(new Date(t.importDate)),
  audit: [{ time: toDtg(new Date(t.importDate)), action: 'Imported from ' + t.paymentMethod, user: 'System' }],
}));


export default function ErrorResolution({ defaultState }: { defaultState?: 'split' | 'remitter' }) {
  const errorData = useMemo(() => allTxns.filter(t => t.status === 'Error' || t.status === 'Suspense'), []);

  const initSelected = (defaultState === 'split' || defaultState === 'remitter') ? (errorData[0] || null) : null;

  const [data, setData] = useState<Txn[]>(errorData);
  const [selected, setSelected] = useState<Txn | null>(initSelected);
  const [editValues, setEditValues] = useState<Record<string, string>>(() => {
    if (!initSelected) return {} as Record<string, string>;
    return {
      status: initSelected.status, remitter: initSelected.remitter, sourceDetails: initSelected.sourceDetails,
      revenueType: initSelected.revenueType, returnPeriod: initSelected.returnPeriod,
      importDate: initSelected.importDate, receiptDate: initSelected.receiptDate,
      paymentMethod: initSelected.paymentMethod, creditDebit: initSelected.creditDebit,
    };
  });
  const [dirty, setDirty] = useState(false);
  const [savedState, setSavedState] = useState<'idle' | 'updated' | 'saved'>('idle');
  const [panelView, setPanelView] = useState<'details' | 'remitter-payments'>(() => {
    return defaultState === 'remitter' ? 'remitter-payments' : 'details';
  });

  const open = (r: Txn) => {
    setSelected(r);
    setEditValues({
      status: r.status, remitter: r.remitter, sourceDetails: r.sourceDetails,
      revenueType: r.revenueType, returnPeriod: r.returnPeriod,
      importDate: r.importDate, receiptDate: r.receiptDate,
      paymentMethod: r.paymentMethod, creditDebit: r.creditDebit,
    });
    setDirty(false);
    setSavedState('idle');
    setPanelView('details');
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
      lastUpdated: toDtg(new Date()), audit: [...t.audit, entry],
    } : t);
    setData(updated);
    setSelected(updated.find(t => t.key === selected.key)!);
    setDirty(false);
    setSavedState('saved');
    setTimeout(() => setSavedState('idle'), 3000);
  };

  // Table always shows error data (no drill-down in main table)
  const tableData = data;

  const columns: ProColumns<Txn>[] = [
    { title: 'Status', dataIndex: 'status', width: 150, fixed: 'left',
      filters: [{ text: 'Error', value: 'Error' }, { text: 'Suspense', value: 'Suspense' }],
      onFilter: (v, r) => r.status === v,
      render: (_, r) => <StatusBadge status={r.status} /> },
    { title: 'Receipt date', dataIndex: 'receiptDate', sorter: true, width: 110 },
    { title: 'Channel', dataIndex: 'paymentMethod', width: 120 },
    { title: 'Transaction ID', dataIndex: 'sourceReceiptId', width: 140,
      render: (_, r) => <Link onClick={(e) => { e.stopPropagation(); open(r); }}>{r.sourceReceiptId}</Link> },
    { title: 'Remitter', dataIndex: 'remitter', width: 180, ellipsis: true },
    { title: 'Details', dataIndex: 'sourceDetails', ellipsis: true, width: 200 },
    { title: 'Amount', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, width: 130, align: 'right',
      render: (_, r) => fmtAud(r.amount) },
    { title: 'Last updated', dataIndex: 'lastUpdated', width: 170, sorter: true, align: 'right' as const },
  ];

  const readOnlyFields = [
    { label: 'Transaction ID', value: selected?.sourceReceiptId },
    { label: 'Amount', value: selected ? fmtAud(selected.amount) : '' },
    { label: 'Remitter', value: selected?.remitter, isRemitterLink: true },
    { label: 'Import date', value: selected?.importDate },
    { label: 'Receipt date', value: selected?.receiptDate },
    { label: 'Status', value: selected?.status, isStatus: true },
  ];

  const channels = ['BPAY', 'Direct Credit', 'Direct Debit', 'Credit Card', 'EFT', 'Australia Post', 'Service NSW', 'IVR Credit Card'];

  const editableFields = [
    { label: 'Channel', key: 'paymentMethod', type: 'select', options: channels },
    { label: 'Credit/Debit', key: 'creditDebit', type: 'select', options: ['CREDIT', 'DEBIT'] },
    { label: 'Revenue type', key: 'revenueType', type: 'select', options: revTypes },
    { label: 'Return period', key: 'returnPeriod', type: 'select', options: retPeriods },
    { label: 'Details', key: 'sourceDetails', type: 'textarea' },
  ];

  const tableTitle = 'Transactions';

  return (
    <ProConfigProvider intl={enUSIntl}>
      <>
        <div style={{ ...pageHeader }}>
          <Text type="secondary" style={{ fontSize: nswTokens.typography.size.md }}>Payment integrator / Operations / </Text>
          <Text style={{ fontSize: nswTokens.typography.size.md }}>Error resolution</Text>
          <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: nswTokens.typography.size.xl }}>Error resolution</Text></div>
        </div>
        <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
          <div style={{ flex: selected ? '0 0 33%' : '1', overflow: 'auto', padding: 16 }}>
            <ProTable<Txn>
              columns={columns.map(col => ({ ...col, title: typeof col.title === 'string' ? <span style={{ whiteSpace: 'nowrap' }}>{col.title}</span> : col.title }))}
              dataSource={tableData} rowKey="key" search={false} headerTitle={tableTitle}
              options={{ reload: true, density: true, setting: true }} defaultSize="small"
              scroll={{ x: 900 }} pagination={{ defaultPageSize: 20, showSizeChanger: true }}
              onRow={(record) => ({
                onClick: () => { if (selected?.key === record.key) { setSelected(null); } else { open(record); } },
                style: { cursor: 'pointer', background: selected?.key === record.key ? nswTokens.brand.light : undefined },
              })}
            />
          </div>

          {selected && (
            <div style={{ flex: '0 0 67%', overflow: 'hidden', background: nswTokens.grey.white, display: 'flex', flexDirection: 'column', height: '100%', borderLeft: splitBorder }}>
              <div style={{ padding: `${nswTokens.spacing.md}px ${nswTokens.spacing.lg}px`, borderBottom: splitBorder, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                <div>
                  <Breadcrumb items={
                    panelView === 'remitter-payments'
                      ? [
                          { title: <a onClick={() => setPanelView('details')}>Transaction {selected.sourceReceiptId}</a> },
                          { title: selected.remitter },
                        ]
                      : [{ title: `Transaction ${selected.sourceReceiptId}` }]
                  } />
                </div>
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
                {panelView === 'remitter-payments' && selected ? (
                  <div style={{ padding: `${nswTokens.spacing.md}px ${nswTokens.spacing.lg}px` }}>
                    <Table
                      dataSource={allTxns.filter(t => t.remitter === selected.remitter)}
                      rowKey="key" size="small" pagination={false} scroll={{ x: 800 }}
                      onRow={(record) => ({ onClick: () => { open(record); setPanelView('details'); }, style: { cursor: 'pointer' } })}
                      columns={[
                        { title: 'Transaction ID', dataIndex: 'sourceReceiptId', width: 120 },
                        { title: 'Trace', dataIndex: 'id', width: 80 },
                        { title: 'Payment channel', dataIndex: 'paymentMethod', width: 120 },
                        { title: 'Date', dataIndex: 'receiptDate', width: 100 },
                        { title: 'Amount', dataIndex: 'amount', align: 'right' as const, width: 120, render: (v: number) => fmtAud(v) },
                        { title: 'Revenue Type', dataIndex: 'revenueType', width: 120 },
                        { title: 'Period', dataIndex: 'returnPeriod', width: 90 },
                        { title: 'Status', dataIndex: 'status', width: 130, render: (v: string) => <StatusBadge status={v} /> },
                      ]}
                    />
                  </div>
                ) : (
                <Tabs defaultActiveKey="details" style={{ padding: '0 24px' }} items={[
                  { key: 'details', label: 'Details', children: (
                    <div style={{ paddingBottom: 24 }}>
                      {/* Error reason banner */}
                      {(selected.status === 'Error' || selected.status === 'Suspense') && (
                        <Alert type={selected.status === 'Error' ? 'error' : 'warning'} banner
                          message={(() => {
                            const ch = selected.paymentMethod;
                            if (selected.status === 'Error') {
                              if (ch === 'BPAY') return 'ERR-3012: BPAY customer reference not found in client register';
                              if (ch === 'Direct Credit') return 'ERR-2001: Remitter BSB/account mismatch — no matching client record';
                              if (ch === 'Credit Card') return 'ERR-4005: Credit card surcharge calculation failed — amount exceeds threshold';
                              if (ch === 'EFT') return 'ERR-2010: Duplicate transaction reference detected within settlement window';
                              if (ch === 'Australia Post') return 'ERR-5001: File line length exceeds 200 characters — CAF format violation';
                              if (ch === 'Direct Debit') return 'ERR-2020: Direct debit dishonour — insufficient funds in payer account';
                              return 'ERR-1000: Unclassified import error — manual review required';
                            }
                            if (ch === 'BPAY') return 'SUS-3001: BPAY payment amount does not match any outstanding invoice';
                            if (ch === 'Direct Credit') return 'SUS-2002: Multiple client matches for remitter — manual allocation required';
                            if (ch === 'EFT') return 'SUS-2011: EFT payment received with no remittance advice';
                            if (ch === 'Credit Card') return 'SUS-4001: Credit card payment pending gateway confirmation';
                            return 'SUS-1000: Transaction could not be automatically allocated — manual review required';
                          })()}
                          style={{ marginBottom: nswTokens.spacing.md }} />
                      )}
                      {readOnlyFields.map((f) => (
                        <div key={f.label} style={{ display: 'flex', borderBottom: splitBorder, minHeight: 44 }}>
                          <div style={{ width: 130, flexShrink: 0, padding: '10px 0' }}><Text strong style={{ fontSize: nswTokens.typography.size.sm }}>{f.label}</Text></div>
                          <div style={{ flex: 1, padding: '10px 0', textAlign: 'right' }}>
                            {f.isRemitterLink ? (
                              <Link onClick={() => setPanelView('remitter-payments')}
                                style={{ color: nswTokens.brand.dark, textUnderlineOffset: 3 }}>
                                {f.value} <RightOutlined style={{ fontSize: 10, marginLeft: 4 }} />
                              </Link>
                            )
                             : f.isStatus ? <StatusBadge status={f.value || ''} />
                             : <Text>{f.value}</Text>}
                          </div>
                        </div>
                      ))}
                      {editableFields.map((f) => (
                        <div key={f.label} style={{ display: 'flex', borderBottom: splitBorder, minHeight: 44, alignItems: 'center' }}>
                          <div style={{ width: 130, flexShrink: 0, padding: '10px 0' }}><Text strong style={{ fontSize: nswTokens.typography.size.sm }}>{f.label}</Text></div>
                          <div style={{ flex: 1, padding: '6px 0', textAlign: 'right' }}>
                            {f.type === 'select' ? (
                              <Select value={editValues[f.key]} onChange={(v) => { setEditValues(p => ({ ...p, [f.key]: v })); setDirty(true); setSavedState('updated'); }}
                                style={{ width: '100%' }} options={f.options!.map(o => ({ label: o, value: o }))}
                                getPopupContainer={() => document.body} />
                            ) : f.type === 'textarea' ? (
                              <Input.TextArea value={editValues[f.key]} autoSize={{ minRows: 2, maxRows: 6 }}
                                onChange={(e) => { setEditValues(p => ({ ...p, [f.key]: e.target.value })); setDirty(true); setSavedState('updated'); }} />
                            ) : (
                              <Input value={editValues[f.key]} onChange={(e) => { setEditValues(p => ({ ...p, [f.key]: e.target.value })); setDirty(true); setSavedState('updated'); }} />
                            )}
                          </div>
                        </div>
                      ))}
                      {/* Ready for export checkbox */}
                      <div style={{ marginTop: 16 }}>
                        <Checkbox
                          checked={editValues.status === 'Ready to export'}
                          onChange={(e) => {
                            const newStatus = e.target.checked ? 'Ready to export' : selected.status;
                            setEditValues(p => ({ ...p, status: newStatus }));
                            setDirty(true);
                            setSavedState('updated');
                          }}
                        >Ready for export</Checkbox>
                      </div>
                    </div>
                  )},
                  { key: 'activity', label: 'Activity Log', children: (
                    <div style={{ paddingTop: 16, paddingBottom: 24 }}>
                      <Timeline items={selected.audit.slice().reverse().map((a) => ({
                        color: a.user === 'System' ? 'blue' : 'green',
                        children: (<div><Text style={{ fontSize: nswTokens.typography.size.sm }}>{a.action}</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{a.time} — {a.user}</Text></div>),
                      }))} />
                    </div>
                  )},
                  { key: 'tools', label: 'Tools', children: (
                    <div style={{ paddingTop: 16, paddingBottom: 24 }}><Text type="secondary">No tools available for this transaction.</Text></div>
                  )},
                ]} />
                )}
              </div>
            </div>
          )}
        </div>
      </>
    </ProConfigProvider>
  );
}
