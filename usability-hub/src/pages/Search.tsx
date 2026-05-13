import { useState } from 'react';
import { Typography, Button, message, Descriptions, Timeline, Card, InputNumber } from 'antd';
import { SearchOutlined, DownloadOutlined } from '@ant-design/icons';
import StatusBadge from '../components/StatusBadge';
import PageHeader from '../components/PageHeader';
import ProTable from '@ant-design/pro-table';
import type { ProColumns } from '@ant-design/pro-table';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import { nswTokens } from '../theme';
import dayjs from 'dayjs';
import rawData from './transactions.json';

const { Text, Link } = Typography;

type Txn = {
  key: string; id: number; receiptDate: string; paymentMethod: string;
  sourceReceiptId: string; amount: number; sourceDetails: string;
  remitter: string; clientId: string; status: string; creditDebit: string;
  transactionType: string; revenueType: string; returnPeriod: string;
  trace: string; customerAccount: string;
};

const fmt = (iso: string) => { const d = new Date(iso); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear(); };
const toDtg = (iso: string) => {
  const d = new Date(iso);
  const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  return String(d.getDate()).padStart(2,'0') + months[d.getMonth()] + String(d.getFullYear()).slice(2) + ' ' + String(d.getHours()).padStart(2,'0') + String(d.getMinutes()).padStart(2,'0') + ' AEST';
};
const statusOpts = ['Imported','Exported','Error','Suspense','Clean','Bank DR'];
const revTypes = ['Payroll Tax','Land Tax','Stamp Duty','Mineral Royalty','Parking Space Levy','Gaming & Wagering','Health Insurance Levy','Emergency Services Levy','Fines & Penalties','Other'];
const retPeriods = ['Q1 2024','Q2 2024','Q3 2024','Q4 2024','FY2024'];
const fmtAud = (v: number) => '$' + v.toLocaleString('en-AU', { minimumFractionDigits: 2 });

// Synthetic client IDs — in production these would be distinct from remitter
const clientIds = ['CL-001','CL-002','CL-003','CL-004','CL-005','CL-006','CL-007','CL-008','CL-009','CL-010'];

const allTxns: Txn[] = (rawData as any[]).map((t: any, i: number) => ({
  key: String(t.id), id: t.id, receiptDate: fmt(t.receiptDate),
  paymentMethod: t.paymentMethod, sourceReceiptId: t.sourceReceiptId, amount: t.amount,
  sourceDetails: t.sourceDetails, remitter: t.remitter,
  clientId: clientIds[i % clientIds.length],
  status: statusOpts[i % statusOpts.length],
  creditDebit: t.creditDebit, transactionType: t.transactionType,
  revenueType: revTypes[i % revTypes.length], returnPeriod: retPeriods[i % retPeriods.length],
  trace: String(t.id).padStart(9, '0'),
  customerAccount: (t as any).customerAccount || `${100000 + (i % 500)}`,
}));

/*
 * Navigation model:
 *
 * Both Client and Remitter are "entity" views that can parent a Transaction.
 * The rule: Transaction is always a child of an entity (Client OR Remitter).
 *
 * Stack patterns:
 *   Results > Client > Transaction
 *   Results > Remitter > Transaction
 *   Results > Account > Transaction (via Client)
 *   Results > Amount (flat filter, no child nesting)
 *
 * If viewing Client and clicking Remitter (or vice versa), we REPLACE
 * the current entity frame rather than nesting entity inside entity.
 */
type NavFrame =
  | { type: 'client'; clientId: string; clientName: string; txns: Txn[] }
  | { type: 'remitter'; remitterName: string; txns: Txn[] }
  | { type: 'transaction'; txn: Txn }
  | { type: 'account'; account: string; txns: Txn[] }
  | { type: 'amount'; amount: number; txns: Txn[] };

function isEntityFrame(f: NavFrame): boolean {
  return f.type === 'client' || f.type === 'remitter';
}

export default function Search() {
  const [results, setResults] = useState<Txn[] | null>(null);
  const [navStack, setNavStack] = useState<NavFrame[]>([]);

  const handleExport = () => message.success('Exported to Excel');

  // Push a Transaction — child of entity, or direct from root. Max depth 3.
  const openTransaction = (txn: Txn) => {
    const currentFrame = navStack[navStack.length - 1];
    if (currentFrame && isEntityFrame(currentFrame) && navStack.length < 3) {
      setNavStack([...navStack, { type: 'transaction', txn }]);
    } else {
      setNavStack([{ type: 'transaction', txn }]);
    }
  };

  // Open Client — replaces entity at same level, pushes from transaction (up to depth 3)
  const openClient = (clientId: string, clientName: string) => {
    const clientFrame: NavFrame = { type: 'client', clientId, clientName, txns: allTxns.filter(t => t.clientId === clientId) };
    const currentFrame = navStack[navStack.length - 1];
    if (currentFrame && isEntityFrame(currentFrame)) {
      setNavStack([...navStack.slice(0, -1), clientFrame]);
    } else if (currentFrame?.type === 'transaction' && navStack.length < 3) {
      setNavStack([...navStack, clientFrame]);
    } else {
      setNavStack([clientFrame]);
    }
  };

  // Open Remitter — replaces entity at same level, pushes from transaction (up to depth 3)
  const openRemitter = (remitterName: string) => {
    const remitterFrame: NavFrame = { type: 'remitter', remitterName, txns: allTxns.filter(t => t.remitter === remitterName) };
    const currentFrame = navStack[navStack.length - 1];
    if (currentFrame && isEntityFrame(currentFrame)) {
      setNavStack([...navStack.slice(0, -1), remitterFrame]);
    } else if (currentFrame?.type === 'transaction' && navStack.length < 3) {
      setNavStack([...navStack, remitterFrame]);
    } else {
      setNavStack([remitterFrame]);
    }
  };

  const openAccount = (account: string) => {
    setNavStack([{ type: 'account', account, txns: allTxns.filter(t => t.customerAccount === account) }]);
  };

  const openAmount = (amount: number) => {
    setNavStack([{ type: 'amount', amount, txns: allTxns.filter(t => Math.abs(t.amount - amount) < 0.01) }]);
  };

  const goBack = () => setNavStack(navStack.slice(0, -1));
  const goToResults = () => setNavStack([]);
  const goToStackLevel = (index: number) => setNavStack(navStack.slice(0, index + 1));

  const resultColumns: ProColumns<Txn>[] = [
    { title: 'Receipt date', dataIndex: 'receiptDate', width: 100, sorter: true, defaultSortOrder: 'descend', hideInSearch: true },
    { title: 'Transaction ID', dataIndex: 'sourceReceiptId', width: 120, hideInSearch: true,
      render: (_, r) => <Link onClick={() => openTransaction(r)}>{r.sourceReceiptId}</Link> },
    { title: 'Trace ID', dataIndex: 'trace', width: 100, hideInSearch: true },
    { title: 'Source', dataIndex: 'paymentMethod', width: 110, filters: [...new Set(allTxns.map(t => t.paymentMethod))].map(v => ({ text: v, value: v })), onFilter: (v, r) => r.paymentMethod === v, hideInSearch: true },
    { title: 'Client', dataIndex: 'clientId', width: 70, filters: [...new Set(allTxns.map(t => t.clientId))].map(v => ({ text: v, value: v })), onFilter: (v, r) => r.clientId === v, hideInSearch: true,
      render: (_, r) => <Link onClick={() => openClient(r.clientId, r.remitter)}>{r.clientId}</Link> },
    { title: 'Remitter', dataIndex: 'remitter', width: 180, ellipsis: true, filters: [...new Set(allTxns.map(t => t.remitter))].slice(0, 20).map(v => ({ text: v, value: v })), onFilter: (v, r) => r.remitter === v, hideInSearch: true,
      render: (_, r) => <Link onClick={() => openRemitter(r.remitter)}>{r.remitter}</Link> },
    { title: 'Revenue type', dataIndex: 'revenueType', width: 160, ellipsis: true, filters: revTypes.filter(Boolean).map(v => ({ text: v, value: v })), onFilter: (v, r) => r.revenueType === v, hideInSearch: true },
    { title: 'Status', dataIndex: 'status', width: 130, filters: statusOpts.map(s => ({ text: s, value: s })), onFilter: (v, r) => r.status === v, hideInSearch: true,
      render: (_, r) => <StatusBadge status={r.status} /> },
    { title: 'Amount', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, width: 140, align: 'right', fixed: 'right' as const, hideInSearch: true,
      render: (_, r) => fmtAud(r.amount) },
    // Search-only fields
    { title: 'Transaction ID', dataIndex: 'transactionId', hideInTable: true, fieldProps: { placeholder: 'SR-7892084' }, order: 5 },
    { title: 'Client ID', dataIndex: 'clientId_search', hideInTable: true, fieldProps: { placeholder: 'CL-001' }, order: 4 },
    { title: 'Amount', dataIndex: 'amountRange', hideInTable: true, order: 3, renderFormItem: () => (
      <div style={{ display: 'flex', gap: nswTokens.spacing.sm, alignItems: 'center' }}>
        <InputNumber placeholder="From" prefix="$" style={{ flex: 1 }} formatter={(v) => v ? `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : ''} parser={(v) => v?.replace(/\$\s?|(,*)/g, '') as any} precision={2} />
        <InputNumber placeholder="To" prefix="$" style={{ flex: 1 }} formatter={(v) => v ? `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : ''} parser={(v) => v?.replace(/\$\s?|(,*)/g, '') as any} precision={2} />
      </div>
    )},
    { title: 'Remitter', dataIndex: 'remitter_search', hideInTable: true, fieldProps: { placeholder: 'Silver Linings Pty Ltd' }, order: 2 },
    { title: 'From date', dataIndex: 'fromDate', valueType: 'date', hideInTable: true, initialValue: dayjs().subtract(24, 'month'), fieldProps: { format: 'DD/MM/YYYY' }, order: 1 },
  ];

  const childListColumns: ProColumns<Txn>[] = [
    { title: 'Receipt date', dataIndex: 'receiptDate', width: 100, sorter: (a, b) => a.receiptDate.localeCompare(b.receiptDate), defaultSortOrder: 'descend' },
    { title: 'Transaction ID', dataIndex: 'sourceReceiptId', width: 120,
      render: (_, r) => <Link onClick={() => openTransaction(r)}>{r.sourceReceiptId}</Link> },
    { title: 'Trace ID', dataIndex: 'trace', width: 100 },
    { title: 'Source', dataIndex: 'paymentMethod', width: 110 },
    { title: 'Client', dataIndex: 'clientId', width: 70,
      render: (_, r) => <Link onClick={() => openClient(r.clientId, r.remitter)}>{r.clientId}</Link> },
    { title: 'Remitter', dataIndex: 'remitter', width: 180, ellipsis: true,
      render: (_, r) => <Link onClick={() => openRemitter(r.remitter)}>{r.remitter}</Link> },
    { title: 'Revenue type', dataIndex: 'revenueType', width: 140, ellipsis: true },
    { title: 'Status', dataIndex: 'status', width: 130, render: (_, r) => <StatusBadge status={r.status} /> },
    { title: 'Amount', dataIndex: 'amount', align: 'right', width: 140, render: (_, r) => fmtAud(r.amount) },
  ];

  const handleSearchSubmit = (params: any) => {
    setNavStack([]);
    let filtered = allTxns;
    const transactionId = params.transactionId;
    const clientId = params.clientId_search;
    const remitter = params.remitter_search;
    if (transactionId) filtered = filtered.filter(t => t.sourceReceiptId.toLowerCase().includes(transactionId.toLowerCase()));
    if (clientId) filtered = filtered.filter(t => t.clientId.toLowerCase().includes(clientId.toLowerCase()));
    if (remitter) filtered = filtered.filter(t => t.remitter.toLowerCase().includes(remitter.toLowerCase()));
    if (params.amountFrom || params.amountTo) {
      const from = params.amountFrom || 0;
      const to = params.amountTo || Infinity;
      filtered = filtered.filter(t => t.amount >= from && t.amount <= to);
    }
    if (params.fromDate) {
      const fromStr = typeof params.fromDate === 'string' ? params.fromDate : dayjs(params.fromDate).format('DD/MM/YYYY');
      if (fromStr) filtered = filtered.filter(t => t.receiptDate >= fromStr);
    }

    // Exact match navigation
    if (transactionId && !clientId && !remitter) {
      const exactTx = filtered.find(t => t.sourceReceiptId.toLowerCase() === transactionId.toLowerCase());
      if (exactTx && filtered.length === 1) {
        setResults(filtered);
        openTransaction(exactTx);
        return;
      }
    }
    if (clientId && !transactionId && !remitter) {
      const exactClient = allTxns.find(t => t.clientId.toLowerCase() === clientId.toLowerCase());
      if (exactClient && filtered.length === allTxns.filter(t => t.clientId === exactClient.clientId).length) {
        setResults(filtered);
        openClient(exactClient.clientId, exactClient.remitter);
        return;
      }
    }
    if (remitter && !transactionId && !clientId) {
      const exactRemitter = allTxns.find(t => t.remitter.toLowerCase() === remitter.toLowerCase());
      if (exactRemitter && filtered.length === allTxns.filter(t => t.remitter === exactRemitter.remitter).length) {
        setResults(filtered);
        openRemitter(exactRemitter.remitter);
        return;
      }
    }

    setResults(filtered);
  };

  /* ── Build breadcrumb for drill-down ── */
  const inDrillDown = navStack.length > 0;
  const currentFrame = inDrillDown ? navStack[navStack.length - 1] : null;

  let breadcrumbItems: { title: React.ReactNode }[] = [];
  let pageTitle = '';
  if (inDrillDown && currentFrame) {
    breadcrumbItems = [{ title: <Link onClick={goToResults}>Search Results</Link> }];
    navStack.forEach((frame, i) => {
      const isLast = i === navStack.length - 1;
      const label = frame.type === 'client' ? `Client: ${frame.clientId}`
        : frame.type === 'transaction' ? `Transaction: ${frame.txn.sourceReceiptId}`
        : frame.type === 'remitter' ? `Remitter: ${frame.remitterName}`
        : frame.type === 'account' ? `Account: ${frame.account}`
        : `Amount: ${fmtAud(frame.amount)}`;
      breadcrumbItems.push({ title: isLast ? label : <Link onClick={() => goToStackLevel(i)}>{label}</Link> });
    });
    pageTitle = currentFrame.type === 'transaction' ? `Transaction ${currentFrame.txn.sourceReceiptId}`
      : currentFrame.type === 'client' ? `Client: ${currentFrame.clientId} — ${currentFrame.clientName}`
      : currentFrame.type === 'remitter' ? `Remitter: ${currentFrame.remitterName}`
      : currentFrame.type === 'account' ? `Account: ${currentFrame.account}`
      : `Amount: ${fmtAud(currentFrame.amount)}`;
  }

  /* ── Single render path ── */
  return (
    <>
      {inDrillDown ? (
        <PageHeader breadcrumbItems={breadcrumbItems} title={pageTitle} onBack={goBack} />
      ) : (
        <PageHeader breadcrumb="Payment integrator / Search" title="Search" />
      )}
      <div style={{ padding: nswTokens.spacing.lg }}>
        {/* Search form — always visible */}
        <ProConfigProvider intl={enUSIntl}>
          <ProTable<Txn>
            dataSource={results || []}
            columns={resultColumns}
            rowKey="key"
            search={{
              labelWidth: 'auto',
              defaultCollapsed: true,
              span: 6,
              optionRender: (searchConfig, formProps) => [
                <Button key="reset" onClick={() => { formProps.form?.resetFields(); setResults(null); setNavStack([]); }}>Reset</Button>,
                <Button key="search" type="primary" onClick={() => formProps.form?.submit()} icon={<SearchOutlined />}>Search</Button>,
              ],
            }}
            onSubmit={handleSearchSubmit}
            onReset={() => { setResults(null); setNavStack([]); }}
            dateFormatter="string"
            headerTitle={results && !inDrillDown ? 'Transactions' : undefined}
            options={results && !inDrillDown ? { reload: false, density: true, setting: true, fullScreen: true } : false}
            scroll={results && !inDrillDown ? { x: 1400 } : undefined}
            showHeader={!!results && !inDrillDown}
            pagination={{ defaultPageSize: 50, showSizeChanger: true, showQuickJumper: true }}
            tableRender={(_, dom) => results !== null && !inDrillDown ? dom : null}
            toolBarRender={() => results && !inDrillDown ? [
              <Button key="export" icon={<DownloadOutlined />} onClick={handleExport}>Export</Button>,
            ] : []}
          />
        </ProConfigProvider>

        {/* Drill-down content */}
        {inDrillDown && currentFrame && (
          currentFrame.type === 'transaction' ? (
            <TransactionDetail txn={currentFrame.txn} onRemitterClick={openRemitter} onAccountClick={openAccount} onAmountClick={openAmount} onClientClick={openClient} />
          ) : (
            <ProConfigProvider intl={enUSIntl}>
              <ProTable<Txn>
                columns={childListColumns}
                dataSource={'txns' in currentFrame ? currentFrame.txns : []}
                rowKey="key"
                search={false}
                headerTitle="Transactions"
                options={false}
                pagination={{ defaultPageSize: 50, showSizeChanger: true }}
                scroll={{ x: 1200 }}
              />
            </ProConfigProvider>
          )
        )}
      </div>
    </>
  );
}


/* ── Transaction Detail child view ── */
function TransactionDetail({ txn, onRemitterClick, onAccountClick, onAmountClick, onClientClick }: {
  txn: Txn;
  onRemitterClick: (name: string) => void;
  onAccountClick: (account: string) => void;
  onAmountClick: (amount: number) => void;
  onClientClick: (clientId: string, clientName: string) => void;
}) {
  const [activeTab, setActiveTab] = useState('processing');

  const tabContent: Record<string, React.ReactNode> = {
    processing: (
      <Timeline items={[
        { color: 'green', children: <><Text strong style={{ fontSize: nswTokens.typography.size.xs }}>Received</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{toDtg(new Date().toISOString())}</Text></> },
        { color: 'green', children: <><Text strong style={{ fontSize: nswTokens.typography.size.xs }}>Imported</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{toDtg(new Date().toISOString())}</Text></> },
        { color: txn.status === 'Exported' ? 'green' : 'gray', children: <><Text strong style={{ fontSize: nswTokens.typography.size.xs }}>Exported</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{txn.status === 'Exported' ? toDtg(new Date().toISOString()) : 'Pending'}</Text></> },
      ]} />
    ),
    activity: (
      <Timeline items={[
        { color: 'blue', children: <><Text strong style={{ fontSize: nswTokens.typography.size.xs }}>Status changed</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{toDtg(new Date().toISOString())}</Text><br /><Text style={{ fontSize: nswTokens.typography.size.xs }}>Imported → {txn.status}</Text></> },
        { color: 'blue', children: <><Text strong style={{ fontSize: nswTokens.typography.size.xs }}>Validation passed</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{toDtg(new Date().toISOString())}</Text><br /><Text style={{ fontSize: nswTokens.typography.size.xs }}>All rules satisfied</Text></> },
        { color: 'blue', children: <><Text strong style={{ fontSize: nswTokens.typography.size.xs }}>Record created</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{toDtg(new Date().toISOString())}</Text><br /><Text style={{ fontSize: nswTokens.typography.size.xs }}>Source: {txn.paymentMethod}</Text></> },
      ]} />
    ),
  };

  return (
    <div style={{ display: 'flex', gap: nswTokens.spacing.lg, flexWrap: 'wrap' }}>
      <Card style={{ borderRadius: nswTokens.borders.radius, flex: '1 1 500px' }} title="Transaction details">
        <Descriptions column={2} bordered labelStyle={{ width: '15%', whiteSpace: 'nowrap' }}>
          <Descriptions.Item label="Transaction ID">{txn.sourceReceiptId}</Descriptions.Item>
          <Descriptions.Item label="Trace ID">{txn.trace}</Descriptions.Item>
          <Descriptions.Item label="Source">{txn.paymentMethod}</Descriptions.Item>
          <Descriptions.Item label="Type">{txn.transactionType}</Descriptions.Item>
          <Descriptions.Item label="Receipt date">{txn.receiptDate}</Descriptions.Item>
          <Descriptions.Item label="Status"><StatusBadge status={txn.status} /></Descriptions.Item>
          <Descriptions.Item label="Amount">{fmtAud(txn.amount)}</Descriptions.Item>
          <Descriptions.Item label="Credit / debit">{txn.creditDebit}</Descriptions.Item>
          <Descriptions.Item label="Client">
            <Link onClick={() => onClientClick(txn.clientId, txn.remitter)}>{txn.clientId}</Link>
          </Descriptions.Item>
          <Descriptions.Item label="Remitter">
            <Link onClick={() => onRemitterClick(txn.remitter)}>{txn.remitter}</Link>
          </Descriptions.Item>
          <Descriptions.Item label="Account number">
            {txn.paymentMethod === 'Direct Debit'
              ? <Link onClick={() => onAccountClick(txn.customerAccount)}>{txn.customerAccount}</Link>
              : <Text type="secondary">—</Text>}
          </Descriptions.Item>
          <Descriptions.Item label="Revenue type">{txn.revenueType}</Descriptions.Item>
          <Descriptions.Item label="Period">{txn.returnPeriod}</Descriptions.Item>
          <Descriptions.Item label="Details">{txn.sourceDetails}</Descriptions.Item>
        </Descriptions>
      </Card>
      <Card
        style={{ borderRadius: nswTokens.borders.radius, flex: '0 0 280px' }}
        tabList={[{ key: 'processing', tab: 'Processing' }, { key: 'activity', tab: 'Activity log' }]}
        activeTabKey={activeTab}
        onTabChange={setActiveTab}
        tabProps={{ size: 'small' }}
      >
        {tabContent[activeTab]}
      </Card>
    </div>
  );
}
