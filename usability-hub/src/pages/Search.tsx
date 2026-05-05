import { useState, useRef } from 'react';
import { Typography, Card, Input, Button, DatePicker, Table, Form, message, Breadcrumb, Descriptions, Timeline, List } from 'antd';
import { SearchOutlined, DownloadOutlined, ArrowLeftOutlined, ClockCircleOutlined } from '@ant-design/icons';
import StatusBadge from '../components/StatusBadge';
import ProTable from '@ant-design/pro-table';
import type { ProColumns } from '@ant-design/pro-table';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import { nswTokens, pageHeader } from '../theme';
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
const statusOpts = ['Imported','Exported','Error','Suspense','Ready to export','Bank DR'];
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

type RecentItem = { label: string; type: string; onClick: () => void };

export default function Search() {
  const [results, setResults] = useState<Txn[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [navStack, setNavStack] = useState<NavFrame[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<RecentItem[]>([]);
  const recentRef = useRef<RecentItem[]>([]);

  const addRecent = (label: string, type: string, onClick: () => void) => {
    const filtered = recentRef.current.filter(r => r.label !== label);
    const updated = [{ label, type, onClick }, ...filtered].slice(0, 8);
    recentRef.current = updated;
    setRecentlyViewed(updated);
  };

  const onSearch = (values: any) => {
    setLoading(true);
    setNavStack([]);
    setTimeout(() => {
      let filtered = allTxns;
      if (values.client) filtered = filtered.filter(t => t.remitter.toLowerCase().includes(values.client.toLowerCase()) || t.clientId.toLowerCase().includes(values.client.toLowerCase()));
      if (values.transactionId) filtered = filtered.filter(t => t.sourceReceiptId.toLowerCase().includes(values.transactionId.toLowerCase()));
      if (values.amount) {
        const cleanAmount = parseFloat(String(values.amount).replace(/[$,\s]/g, ''));
        if (!isNaN(cleanAmount)) filtered = filtered.filter(t => Math.abs(t.amount - cleanAmount) < 0.01);
      }
      if (values.fromDate) {
        const from = values.fromDate.format('DD/MM/YYYY');
        filtered = filtered.filter(t => t.receiptDate >= from);
      }
      setResults(filtered);
      setLoading(false);
    }, 500);
  };

  const handleExport = () => message.success('Exported to Excel');

  // Push a Transaction — child of entity, or direct from root. Max depth 3.
  const openTransaction = (txn: Txn) => {
    addRecent(`Transaction: ${txn.sourceReceiptId}`, 'Transaction', () => openTransaction(txn));
    const currentFrame = navStack[navStack.length - 1];
    if (currentFrame && isEntityFrame(currentFrame) && navStack.length < 3) {
      setNavStack([...navStack, { type: 'transaction', txn }]);
    } else {
      setNavStack([{ type: 'transaction', txn }]);
    }
  };

  // Open Client — replaces entity at same level, pushes from transaction (up to depth 3)
  const openClient = (clientId: string, clientName: string) => {
    addRecent(`Client: ${clientId}`, 'Client', () => openClient(clientId, clientName));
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
    addRecent(`Remitter: ${remitterName}`, 'Remitter', () => openRemitter(remitterName));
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
    { title: 'Channel', dataIndex: 'paymentMethod', width: 110, filters: [...new Set(allTxns.map(t => t.paymentMethod))].map(v => ({ text: v, value: v })), onFilter: (v, r) => r.paymentMethod === v },
    { title: 'Transaction', dataIndex: 'sourceReceiptId', width: 120,
      render: (_, r) => <Link onClick={() => openTransaction(r)}>{r.sourceReceiptId}</Link> },
    { title: 'Trace / Bank Ref', dataIndex: 'trace', width: 105 },
    { title: 'Date', dataIndex: 'receiptDate', width: 100, sorter: true, defaultSortOrder: 'descend' },
    { title: 'Client', dataIndex: 'clientId', width: 70,
      render: (_, r) => <Link onClick={() => openClient(r.clientId, r.remitter)}>{r.clientId}</Link> },
    { title: 'Remitter', dataIndex: 'remitter', width: 180, ellipsis: true,
      render: (_, r) => <Link onClick={() => openRemitter(r.remitter)}>{r.remitter}</Link> },
    { title: 'Revenue Type', dataIndex: 'revenueType', width: 160, ellipsis: true, filters: revTypes.filter(Boolean).map(v => ({ text: v, value: v })), onFilter: (v, r) => r.revenueType === v },
    { title: 'Period', dataIndex: 'returnPeriod', width: 80, filters: retPeriods.filter(Boolean).map(v => ({ text: v, value: v })), onFilter: (v, r) => r.returnPeriod === v },
    { title: 'Status', dataIndex: 'status', width: 130, filters: statusOpts.map(s => ({ text: s, value: s })), onFilter: (v, r) => r.status === v,
      render: (_, r) => <StatusBadge status={r.status} /> },
    { title: 'Amount', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, width: 140, align: 'right', fixed: 'right' as const,
      render: (_, r) => <Link onClick={() => openAmount(r.amount)}>{fmtAud(r.amount)}</Link> },
  ];

  const childListColumns = [
    { title: 'Channel', dataIndex: 'paymentMethod', width: 120, render: (v: string) => v },
    { title: 'Transaction', dataIndex: 'sourceReceiptId', width: 130,
      render: (_: string, r: Txn) => <Link onClick={() => openTransaction(r)}>{r.sourceReceiptId}</Link> },
    { title: 'Trace / Bank Ref', dataIndex: 'trace', width: 110 },
    { title: 'Date', dataIndex: 'receiptDate', width: 100 },
    { title: 'Client', dataIndex: 'clientId', width: 100,
      render: (_: string, r: Txn) => <Link onClick={() => openClient(r.clientId, r.remitter)}>{r.clientId}</Link> },
    { title: 'Remitter', dataIndex: 'remitter', width: 180, ellipsis: true,
      render: (v: string) => <Link onClick={() => openRemitter(v)}>{v}</Link> },
    { title: 'Status', dataIndex: 'status', width: 140, render: (v: string) => <StatusBadge status={v} /> },
    { title: 'Amount', dataIndex: 'amount', align: 'right' as const, width: 130, render: (v: number) => fmtAud(v) },
  ];

  /* ── Search form (always visible) ── */
  const searchCard = (
    <Card style={{ borderRadius: nswTokens.borders.radius, marginBottom: nswTokens.spacing.lg }}>
      <Form layout="inline" onFinish={onSearch} style={{ flexWrap: 'wrap', gap: 8 }}>
        <Form.Item name="client" style={{ marginBottom: 8 }}>
          <Input placeholder="Client" allowClear style={{ width: 200 }} />
        </Form.Item>
        <Form.Item name="transactionId" style={{ marginBottom: 8 }}>
          <Input placeholder="Transaction ID" allowClear style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="amount" style={{ marginBottom: 8 }}>
          <Input placeholder="Amount" allowClear style={{ width: 140 }} prefix="$" />
        </Form.Item>
        <Form.Item name="fromDate" style={{ marginBottom: 8 }}>
          <DatePicker placeholder="From date" format="DD/MM/YYYY" style={{ width: 160 }} />
        </Form.Item>
        <Form.Item style={{ marginBottom: 8 }}>
          <Button type="primary" htmlType="submit" icon={<SearchOutlined />} loading={loading}>Search</Button>
        </Form.Item>
      </Form>
    </Card>
  );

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
      <div style={{ ...pageHeader }}>
        {inDrillDown ? (
          <>
            <Breadcrumb items={breadcrumbItems} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
              <Button type="text" icon={<ArrowLeftOutlined />} onClick={goBack} />
              <Text strong style={{ fontSize: nswTokens.typography.size.xl }}>{pageTitle}</Text>
            </div>
          </>
        ) : (
          <>
            <Text type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>Payment integrator / </Text>
            <Text style={{ fontSize: nswTokens.typography.size.sm }}>Search</Text>
            <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: nswTokens.typography.size.xl }}>Search</Text></div>
          </>
        )}
      </div>
      <div style={{ padding: 24 }}>
        {searchCard}

        {inDrillDown && currentFrame ? (
          currentFrame.type === 'transaction' ? (
            <TransactionDetail txn={currentFrame.txn} onRemitterClick={openRemitter} onAccountClick={openAccount} onAmountClick={openAmount} onClientClick={openClient} />
          ) : (
            <Card style={{ borderRadius: nswTokens.borders.radius }}
              variant="borderless"
              styles={{ header: { borderBottom: 'none', paddingBottom: 0 } }}
              title={<Text strong style={{ fontSize: nswTokens.typography.size.md }}>
                {currentFrame.type === 'client' && `Transaction history for client ${currentFrame.clientId}`}
                {currentFrame.type === 'remitter' && `All transactions from remitter: ${currentFrame.remitterName}`}
                {currentFrame.type === 'account' && `Previous payments for account: ${currentFrame.account}`}
                {currentFrame.type === 'amount' && `All transactions matching ${fmtAud(currentFrame.amount)}`}
              </Text>}
            >
              <Table dataSource={'txns' in currentFrame ? currentFrame.txns : []} columns={childListColumns} rowKey="key" size="small" pagination={{ defaultPageSize: 20, showSizeChanger: true }} scroll={{ x: 1100 }} />
            </Card>
          )
        ) : results !== null ? (
          <ProConfigProvider intl={enUSIntl}>
            <ProTable<Txn>
              dataSource={results}
              columns={resultColumns}
              rowKey="key"
              search={false}
              dateFormatter="string"
              headerTitle={`${results.length} result${results.length !== 1 ? 's' : ''} found`}
              options={{ reload: false, density: true, setting: true, fullScreen: true }}
              defaultSize="small"
              scroll={{ x: 1400 }}
              pagination={{ defaultPageSize: 20, showSizeChanger: true, showQuickJumper: true }}
              locale={{ emptyText: 'No transactions match your search criteria.' }}
              toolBarRender={() => [
                <Button key="export" icon={<DownloadOutlined />} size="small" onClick={handleExport}>Export</Button>,
              ]}
            />
          </ProConfigProvider>
        ) : recentlyViewed.length > 0 ? (
          <Card style={{ borderRadius: nswTokens.borders.radius }}
            variant="borderless"
            styles={{ header: { borderBottom: 'none', paddingBottom: 0 } }}
            title={<Text strong style={{ fontSize: nswTokens.typography.size.md }}>Recently viewed</Text>}
          >
            <List
              size="small"
              dataSource={recentlyViewed}
              renderItem={(item) => (
                <List.Item style={{ cursor: 'pointer', padding: '8px 0' }} onClick={item.onClick}>
                  <ClockCircleOutlined style={{ color: nswTokens.grey['02'], marginRight: 8 }} />
                  <Text type="secondary" style={{ marginRight: 8, fontSize: nswTokens.typography.size.xs }}>{item.type}</Text>
                  <Link>{item.label}</Link>
                </List.Item>
              )}
            />
          </Card>
        ) : null}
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
  return (
    <div style={{ display: 'flex', gap: nswTokens.spacing.lg, flexWrap: 'wrap' }}>
      <Card style={{ borderRadius: nswTokens.borders.radius, flex: '1 1 500px' }} title={<Text strong>Transaction Details</Text>}>
        <Descriptions column={2} size="small" bordered>
          <Descriptions.Item label="Transaction ID">{txn.sourceReceiptId}</Descriptions.Item>
          <Descriptions.Item label="Trace / Bank Ref">{txn.trace}</Descriptions.Item>
          <Descriptions.Item label="Channel">{txn.paymentMethod}</Descriptions.Item>
          <Descriptions.Item label="Type">{txn.transactionType}</Descriptions.Item>
          <Descriptions.Item label="Date">{txn.receiptDate}</Descriptions.Item>
          <Descriptions.Item label="Status"><StatusBadge status={txn.status} /></Descriptions.Item>
          <Descriptions.Item label="Amount">
            <Link onClick={() => onAmountClick(txn.amount)}>{fmtAud(txn.amount)}</Link>
          </Descriptions.Item>
          <Descriptions.Item label="Credit / Debit">{txn.creditDebit}</Descriptions.Item>
          <Descriptions.Item label="Client ID">
            <Link onClick={() => onClientClick(txn.clientId, txn.remitter)}>{txn.clientId}</Link>
          </Descriptions.Item>
          <Descriptions.Item label="Remitter">
            <Link onClick={() => onRemitterClick(txn.remitter)}>{txn.remitter}</Link>
          </Descriptions.Item>
          <Descriptions.Item label="Account Number">
            {txn.paymentMethod === 'Direct Debit'
              ? <Link onClick={() => onAccountClick(txn.customerAccount)}>{txn.customerAccount}</Link>
              : <Text type="secondary">—</Text>}
          </Descriptions.Item>
          <Descriptions.Item label="Revenue Type">{txn.revenueType}</Descriptions.Item>
          <Descriptions.Item label="Period">{txn.returnPeriod}</Descriptions.Item>
          <Descriptions.Item label="Details">{txn.sourceDetails}</Descriptions.Item>
        </Descriptions>
      </Card>
      <Card style={{ borderRadius: nswTokens.borders.radius, flex: '0 0 280px' }} title={<Text strong>Processing History</Text>}>
        <Timeline items={[
          { color: 'green', children: <><Text strong style={{ fontSize: nswTokens.typography.size.xs }}>Received</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{toDtg(new Date().toISOString())}</Text></> },
          { color: 'green', children: <><Text strong style={{ fontSize: nswTokens.typography.size.xs }}>Imported</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{toDtg(new Date().toISOString())}</Text></> },
          { color: txn.status === 'Exported' ? 'green' : 'gray', children: <><Text strong style={{ fontSize: nswTokens.typography.size.xs }}>Exported</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{txn.status === 'Exported' ? toDtg(new Date().toISOString()) : 'Pending'}</Text></> },
        ]} />
      </Card>
    </div>
  );
}
