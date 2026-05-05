import { useState } from 'react';
import { Typography, Button, Card, Table, Breadcrumb, Descriptions, Timeline } from 'antd';
import { ArrowLeftOutlined, DownloadOutlined } from '@ant-design/icons';
import StatusBadge from '../components/StatusBadge';
import ProTable from '@ant-design/pro-table';
import type { ProColumns } from '@ant-design/pro-table';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import { nswTokens, pageHeader, splitBorder } from '../theme';
import rawData from './transactions.json';

const { Text, Link } = Typography;

type Txn = {
  key: string; id: number; receiptDate: string; importDate: string;
  paymentMethod: string; sourceReceiptId: string; customerBsb: string;
  customerAccount: string; amount: number; sourceDetails: string;
  remitter: string; clientId: string; revenueType: string; returnPeriod: string;
  status: string; creditDebit: string; transactionType: string; trace: string;
};

const fmt = (iso: string) => { const d = new Date(iso); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear(); };
const toDtg = (iso: string) => {
  const d = new Date(iso);
  const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  return String(d.getDate()).padStart(2,'0') + months[d.getMonth()] + String(d.getFullYear()).slice(2) + ' ' + String(d.getHours()).padStart(2,'0') + String(d.getMinutes()).padStart(2,'0') + ' AEST';
};
const statusOpts = ['Imported','Exported','Error','Suspense','Ready to export','Bank DR'];
const revTypes = ['Payroll Tax','Land Tax','Stamp Duty','Mineral Royalty','Parking Space Levy',''];
const retPeriods = ['Q1 2024','Q2 2024','Q3 2024','Q4 2024','FY2024',''];
const fmtAud = (v: number) => '$' + v.toLocaleString('en-AU', { minimumFractionDigits: 2 });
const clientIds = ['CL-001','CL-002','CL-003','CL-004','CL-005','CL-006','CL-007','CL-008','CL-009','CL-010'];

const transactions: Txn[] = (rawData as any[]).map((t: any, i: number) => ({
  key: String(t.id), id: t.id, receiptDate: fmt(t.receiptDate), importDate: fmt(t.importDate),
  paymentMethod: t.paymentMethod, sourceReceiptId: t.sourceReceiptId, customerBsb: t.customerBsb,
  customerAccount: t.customerAccount || `${100000 + (i % 500)}`, amount: t.amount,
  sourceDetails: t.sourceDetails, remitter: t.remitter, clientId: clientIds[i % clientIds.length],
  revenueType: revTypes[i % revTypes.length], returnPeriod: retPeriods[i % retPeriods.length],
  status: statusOpts[i % statusOpts.length], creditDebit: t.creditDebit, transactionType: t.transactionType,
  trace: String(t.id).padStart(9, '0'),
}));

const uv = (field: keyof Txn) => [...new Set(transactions.map((t) => String(t[field])))].sort().map((v) => ({ text: v, value: v }));

/* ── Navigation stack (same pattern as Search) ── */
type NavFrame =
  | { type: 'client'; clientId: string; clientName: string; txns: Txn[] }
  | { type: 'remitter'; remitterName: string; txns: Txn[] }
  | { type: 'transaction'; txn: Txn }
  | { type: 'account'; account: string; txns: Txn[] }
  | { type: 'amount'; amount: number; txns: Txn[] };

function isEntityFrame(f: NavFrame): boolean {
  return f.type === 'client' || f.type === 'remitter';
}

export default function TransactionList() {
  const [searchText, setSearchText] = useState('');
  const [navStack, setNavStack] = useState<NavFrame[]>([]);

  const filtered = searchText ? transactions.filter((t) => Object.values(t).some((v) => String(v).toLowerCase().includes(searchText.toLowerCase()))) : transactions;

  // Navigation actions — max depth 3 (Entity > Transaction > Entity)
  const openTransaction = (txn: Txn) => {
    const currentFrame = navStack[navStack.length - 1];
    if (currentFrame && isEntityFrame(currentFrame) && navStack.length < 3) {
      setNavStack([...navStack, { type: 'transaction', txn }]);
    } else {
      setNavStack([{ type: 'transaction', txn }]);
    }
  };

  const openClient = (clientId: string, clientName: string) => {
    const clientFrame: NavFrame = { type: 'client', clientId, clientName, txns: transactions.filter(t => t.clientId === clientId) };
    const currentFrame = navStack[navStack.length - 1];
    if (currentFrame && isEntityFrame(currentFrame)) {
      setNavStack([...navStack.slice(0, -1), clientFrame]);
    } else if (currentFrame?.type === 'transaction' && navStack.length < 3) {
      setNavStack([...navStack, clientFrame]);
    } else {
      setNavStack([clientFrame]);
    }
  };

  const openRemitter = (remitterName: string) => {
    const remitterFrame: NavFrame = { type: 'remitter', remitterName, txns: transactions.filter(t => t.remitter === remitterName) };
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
    setNavStack([{ type: 'account', account, txns: transactions.filter(t => t.customerAccount === account) }]);
  };

  const openAmount = (amount: number) => {
    setNavStack([{ type: 'amount', amount, txns: transactions.filter(t => Math.abs(t.amount - amount) < 0.01) }]);
  };

  const goBack = () => setNavStack(navStack.slice(0, -1));
  const goToList = () => setNavStack([]);
  const goToStackLevel = (index: number) => setNavStack(navStack.slice(0, index + 1));

  const childListColumns = [
    { title: 'Channel', dataIndex: 'paymentMethod', width: 120, render: (v: string) => v },
    { title: 'Transaction', dataIndex: 'sourceReceiptId', width: 130,
      render: (_: string, r: Txn) => <Link onClick={() => openTransaction(r)}>{r.sourceReceiptId}</Link> },
    { title: 'Trace', dataIndex: 'trace', width: 100 },
    { title: 'Date', dataIndex: 'receiptDate', width: 100 },
    { title: 'Client', dataIndex: 'clientId', width: 100,
      render: (_: string, r: Txn) => <Link onClick={() => openClient(r.clientId, r.remitter)}>{r.clientId}</Link> },
    { title: 'Remitter', dataIndex: 'remitter', width: 180, ellipsis: true,
      render: (v: string) => <Link onClick={() => openRemitter(v)}>{v}</Link> },
    { title: 'Status', dataIndex: 'status', width: 140, render: (v: string) => <StatusBadge status={v} /> },
    { title: 'Amount', dataIndex: 'amount', align: 'right' as const, width: 130, render: (v: number) => fmtAud(v) },
  ];

  /* ── Child view rendering ── */
  if (navStack.length > 0) {
    const currentFrame = navStack[navStack.length - 1];

    const breadcrumbItems: { title: React.ReactNode }[] = [
      { title: <Link onClick={goToList}>Transactions</Link> },
    ];
    navStack.forEach((frame, i) => {
      const isLast = i === navStack.length - 1;
      const label = frame.type === 'client' ? `Client: ${frame.clientId}`
        : frame.type === 'transaction' ? `Transaction: ${frame.txn.sourceReceiptId}`
        : frame.type === 'remitter' ? `Remitter: ${frame.remitterName}`
        : frame.type === 'account' ? `Account: ${frame.account}`
        : `Amount: ${fmtAud(frame.amount)}`;
      breadcrumbItems.push({ title: isLast ? label : <Link onClick={() => goToStackLevel(i)}>{label}</Link> });
    });

    const pageTitle = currentFrame.type === 'transaction' ? `Transaction ${currentFrame.txn.sourceReceiptId}`
      : currentFrame.type === 'client' ? `Client: ${currentFrame.clientId} — ${currentFrame.clientName}`
      : currentFrame.type === 'remitter' ? `Remitter: ${currentFrame.remitterName}`
      : currentFrame.type === 'account' ? `Account: ${currentFrame.account}`
      : `Amount: ${fmtAud(currentFrame.amount)}`;

    return (
      <>
        <div style={{ ...pageHeader }}>
          <Breadcrumb items={breadcrumbItems} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
            <Button type="text" icon={<ArrowLeftOutlined />} onClick={goBack} />
            <Text strong style={{ fontSize: nswTokens.typography.size.xl }}>{pageTitle}</Text>
          </div>
        </div>
        <div style={{ padding: 24 }}>
          {currentFrame.type === 'transaction' ? (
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
          )}
        </div>
      </>
    );
  }

  /* ── Main table columns ── */
  const columns: ProColumns<Txn>[] = [
    { title: 'Channel', dataIndex: 'paymentMethod', width: 110, filters: uv('paymentMethod'), onFilter: (v, r) => r.paymentMethod === v,
      render: (_, r) => r.paymentMethod },
    { title: 'Transaction', dataIndex: 'sourceReceiptId', width: 120,
      render: (_, r) => <Link onClick={() => openTransaction(r)}>{r.sourceReceiptId}</Link> },
    { title: 'Trace', dataIndex: 'trace', width: 100 },
    { title: 'Date', dataIndex: 'receiptDate', sorter: true, width: 100, defaultSortOrder: 'descend' },
    { title: 'Client', dataIndex: 'clientId', width: 70,
      render: (_, r) => <Link onClick={() => openClient(r.clientId, r.remitter)}>{r.clientId}</Link> },
    { title: 'Remitter', dataIndex: 'remitter', width: 180, ellipsis: true,
      render: (_, r) => <Link onClick={() => openRemitter(r.remitter)}>{r.remitter}</Link> },
    { title: 'Type', dataIndex: 'transactionType', width: 100,
      render: (_, r) => r.transactionType },
    { title: 'Revenue Type', dataIndex: 'revenueType', width: 160, ellipsis: true, filters: revTypes.filter(Boolean).map(r => ({ text: r, value: r })), onFilter: (v, r) => r.revenueType === v },
    { title: 'Period', dataIndex: 'returnPeriod', width: 80, filters: retPeriods.filter(Boolean).map(r => ({ text: r, value: r })), onFilter: (v, r) => r.returnPeriod === v },
    { title: 'Status', dataIndex: 'status', width: 130, filters: statusOpts.map(s => ({ text: s, value: s })), onFilter: (v, r) => r.status === v,
      render: (_, r) => <StatusBadge status={r.status} /> },
    { title: 'Amount', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, width: 140, align: 'right', fixed: 'right' as const,
      render: (_, r) => fmtAud(r.amount) },
  ];

  /* ── Main list view ── */
  return (
    <ProConfigProvider intl={enUSIntl}>
      <>
        <div style={{ ...pageHeader }}>
          <Text type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>Payment integrator / Reports / </Text>
          <Text style={{ fontSize: nswTokens.typography.size.sm }}>Transactions</Text>
          <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: nswTokens.typography.size.xl }}>Transactions</Text></div>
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
            defaultSize="small"
            columnsState={{ persistenceType: 'localStorage', persistenceKey: 'pi-txn-cols-v3' }}
            scroll={{ x: 1400 }}
            pagination={{ defaultPageSize: 50, showSizeChanger: true, showQuickJumper: true, pageSizeOptions: ['50','100','200','500'] }}
            toolbar={{ search: { placeholder: 'Search transactions...', allowClear: true, style: { width: 232 }, onSearch: (v: string) => setSearchText(v) } }}
            toolBarRender={() => [
              <Button key="export" icon={<DownloadOutlined />} size="small" onClick={() => {}}>Export</Button>,
            ]}
          />
        </div>
      </>
    </ProConfigProvider>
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
          <Descriptions.Item label="Trace">{txn.trace}</Descriptions.Item>
          <Descriptions.Item label="Channel">{txn.paymentMethod}</Descriptions.Item>
          <Descriptions.Item label="Type">{txn.transactionType}</Descriptions.Item>
          <Descriptions.Item label="Receipt Date">{txn.receiptDate}</Descriptions.Item>
          <Descriptions.Item label="Import Date">{txn.importDate}</Descriptions.Item>
          <Descriptions.Item label="Status"><StatusBadge status={txn.status} /></Descriptions.Item>
          <Descriptions.Item label="Credit / Debit">{txn.creditDebit}</Descriptions.Item>
          <Descriptions.Item label="Amount">
            <Link onClick={() => onAmountClick(txn.amount)}>{fmtAud(txn.amount)}</Link>
          </Descriptions.Item>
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
          <Descriptions.Item label="BSB">{txn.customerBsb || '—'}</Descriptions.Item>
          <Descriptions.Item label="Revenue Type">{txn.revenueType || '—'}</Descriptions.Item>
          <Descriptions.Item label="Period">{txn.returnPeriod || '—'}</Descriptions.Item>
          <Descriptions.Item label="Details">{txn.sourceDetails}</Descriptions.Item>
        </Descriptions>
      </Card>
      <Card style={{ borderRadius: nswTokens.borders.radius, flex: '0 0 280px' }} title={<Text strong>Processing History</Text>}>
        <Timeline items={[
          { color: 'green', children: <><Text strong style={{ fontSize: nswTokens.typography.size.xs }}>Received</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{toDtg(txn.importDate)}</Text></> },
          { color: 'green', children: <><Text strong style={{ fontSize: nswTokens.typography.size.xs }}>Imported</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{toDtg(txn.importDate)}</Text></> },
          { color: txn.status === 'Exported' ? 'green' : 'gray', children: <><Text strong style={{ fontSize: nswTokens.typography.size.xs }}>Exported</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{txn.status === 'Exported' ? toDtg(txn.importDate) : 'Pending'}</Text></> },
        ]} />
      </Card>
    </div>
  );
}
