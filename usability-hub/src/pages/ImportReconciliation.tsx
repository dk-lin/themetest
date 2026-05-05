import { useState } from 'react';
import { Typography, Card, Button, message, Tag, Modal, Tabs, Table, InputNumber, Drawer } from 'antd';
import { SaveOutlined, CheckCircleOutlined, HistoryOutlined, PlusOutlined, CheckOutlined, WarningOutlined, DeleteOutlined } from '@ant-design/icons';
import StatusBadge from '../components/StatusBadge';
import { nswTokens, pageHeader, splitBorder, summaryRowBg, formLabelBg } from '../theme';

/* ── Westpac Import Reconciliation summary data ── */
type SummaryRow = { key: string; source: string; fileDate: string; transaction: number; bulkPayment: number | null; children?: SummaryRow[] };
const summaryData: SummaryRow[] = [
  { key: '1', source: 'Westpac Direct Credit', fileDate: '', transaction: 12450230.10 + 10234100.00, bulkPayment: null, children: [
    { key: '1-1', source: 'Westpac Direct Credit', fileDate: '20MAR25 0645 AEST', transaction: 12450230.10, bulkPayment: null },
    { key: '1-2', source: 'Westpac Direct Credit', fileDate: '19MAR25 0645 AEST', transaction: 10234100.00, bulkPayment: null },
  ]},
  { key: '2', source: 'Westpac Australia Post - Invoices', fileDate: '19MAR25 0645 AEST', transaction: 1077623.30, bulkPayment: 1346445.51 },
  { key: '3', source: 'Westpac BPAY - Returns', fileDate: '20MAR25 0645 AEST', transaction: 892371.29, bulkPayment: 892371.29 },
  { key: '4', source: 'Westpac BPAY - Invoices', fileDate: '20MAR25 0645 AEST', transaction: 8561694.06, bulkPayment: 8561694.06 },
  { key: '5', source: 'Westpac Direct Debit', fileDate: '20MAR25 0645 AEST', transaction: 3171037.52, bulkPayment: 3171037.52 },
  { key: '6', source: 'Westpac Web Credit Card - Invoices', fileDate: '', transaction: 2076689.83 + 1534210.45, bulkPayment: 2076689.83 + 1534210.45, children: [
    { key: '6-1', source: 'Westpac Web Credit Card - Invoices', fileDate: '20MAR25 0645 AEST', transaction: 2076689.83, bulkPayment: 2076689.83 },
    { key: '6-2', source: 'Westpac Web Credit Card - Invoices', fileDate: '19MAR25 0645 AEST', transaction: 1534210.45, bulkPayment: 1534210.45 },
  ]},
  { key: '7', source: 'Westpac IVR Credit Card - Invoices', fileDate: '20MAR25 0645 AEST', transaction: 218899.00, bulkPayment: 218899.00 },
  { key: '8', source: 'Westpac Service NSW - Invoices', fileDate: '19MAR25 0645 AEST', transaction: 37358.35, bulkPayment: 48016.85 },
];

const { Text } = Typography;
const fmtAud = (v: number) => (v < 0 ? '-$' : '$') + Math.abs(v).toLocaleString('en-AU', { minimumFractionDigits: 2 });
const fmtInput = (v: string | number | undefined) => {
  if (v === undefined || v === '') return '$0.00';
  const num = typeof v === 'string' ? parseFloat(v) : v;
  if (isNaN(num)) return '$0.00';
  return '$' + Math.abs(num).toLocaleString('en-AU', { minimumFractionDigits: 2 });
};
const parseInput = (v: string | undefined) => Number(v?.replace(/[^0-9.-]/g, '') || 0);
const today = new Date();
const systemDate = String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear();
const defaultClosingBalance = 1394462.36;

type RecRow = { id: string; description: string; fileDate: string; systemAmount: number; bankAmount: number };

const initialData: RecRow[] = [
  { id: '1', description: 'Australia Post AP Invoices', fileDate: '20MAR25 0645 AEST', systemAmount: 1077623.30, bankAmount: 1346445.51 },
  { id: '2', description: 'Australia Post AP Returns', fileDate: '20MAR25 0645 AEST', systemAmount: 0, bankAmount: 0 },
  { id: '3', description: 'Service NSW Invoices', fileDate: '20MAR25 0645 AEST', systemAmount: 37358.35, bankAmount: 48016.85 },
  { id: '4', description: 'Service NSW Returns', fileDate: '20MAR25 0645 AEST', systemAmount: 0, bankAmount: 0 },
];

type TransferRow = { id: string; accountName: string; accountNumber: string; amount: number };
const initialTransfers: TransferRow[] = [
  { id: '1', accountName: 'Crown Consolidated', accountNumber: '***-*** ******50', amount: 1394198.10 },
  { id: '2', accountName: 'Crown Fund (FHOGS & Homebuilder)', accountNumber: '***-*** *****3575', amount: 264.26 },
];

const savedHistory = [
  { key: '1', date: '19/03/2025', status: 'Reconciled', systemTotal: '$257,713,672.12', bankNet: '$257,713,672.12', variance: '$0.00', savedBy: 'demo@revenue.nsw.gov.au', savedAt: '19/03/2025 14:32' },
  { key: '2', date: '18/03/2025', status: 'Reconciled', systemTotal: '$198,456,231.45', bankNet: '$198,456,231.45', variance: '$0.00', savedBy: 'jane.smith@revenue.nsw.gov.au', savedAt: '18/03/2025 15:10' },
  { key: '3', date: '17/03/2025', status: 'Reconciled', systemTotal: '$312,890,112.67', bankNet: '$312,890,112.67', variance: '$0.00', savedBy: 'demo@revenue.nsw.gov.au', savedAt: '17/03/2025 14:45' },
  { key: '4', date: '14/03/2025', status: 'Reconciled', systemTotal: '$245,678,901.23', bankNet: '$245,678,901.23', variance: '$0.00', savedBy: 'john.doe@revenue.nsw.gov.au', savedAt: '14/03/2025 16:02' },
  { key: '5', date: '13/03/2025', status: 'Variance', systemTotal: '$189,234,567.89', bankNet: '$189,235,012.34', variance: '-$444.45', savedBy: 'jane.smith@revenue.nsw.gov.au', savedAt: '13/03/2025 15:30' },
];

const inputStyle: React.CSSProperties = { width: 160, textAlign: 'right' };

export default function ImportReconciliation({ defaultState }: { defaultState?: 'history' } = {}) {
  const [data, setData] = useState(initialData);
  const [transfers, setTransfers] = useState(initialTransfers);
  const [closingBalance, setClosingBalance] = useState(defaultClosingBalance);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState(defaultState === 'history' ? 'history' : 'current');
  const [historyDrawer, setHistoryDrawer] = useState<typeof savedHistory[0] | null>(null);

  const updateRow = (id: string, field: 'systemAmount' | 'bankAmount', value: number | null) => {
    setData(prev => prev.map(r => {
      if (r.id !== id) return r;
      let v = value ?? 0;
      return { ...r, [field]: v };
    }));
  };

  const updateTransfer = (id: string, value: number | null) => {
    const v = Math.max(0, value ?? 0);
    setTransfers(prev => {
      const updated = prev.map(r => r.id === id ? { ...r, amount: v } : r);
      // The total must stay fixed at closingBalance.
      // Redistribute the remainder to the last row that isn't the one being edited.
      const fixedTotal = closingBalance;
      const editedIdx = updated.findIndex(r => r.id === id);
      const othersSum = updated.reduce((s, r, i) => i === editedIdx ? s : s + r.amount, 0);
      const editedVal = updated[editedIdx].amount;
      const deficit = fixedTotal - editedVal - othersSum;
      // Apply deficit to the last other row
      const lastOtherIdx = editedIdx === updated.length - 1 ? updated.length - 2 : updated.length - 1;
      if (lastOtherIdx >= 0 && lastOtherIdx !== editedIdx) {
        updated[lastOtherIdx] = { ...updated[lastOtherIdx], amount: Math.max(0, updated[lastOtherIdx].amount + deficit) };
      }
      return updated;
    });
  };

  const systemTotal = data.reduce((s, r) => s + r.systemAmount, 0);

  const addRow = () => {
    const now = new Date();
    const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
    const dtg = String(now.getDate()).padStart(2,'0') + months[now.getMonth()] + String(now.getFullYear()).slice(2) + ' ' + String(now.getHours()).padStart(2,'0') + String(now.getMinutes()).padStart(2,'0') + ' AEST';
    setData(prev => [...prev, { id: String(Date.now()), description: 'New entry', fileDate: dtg, systemAmount: 0, bankAmount: 0 }]);
  };
  const deleteRow = (id: string) => {
    setData(prev => prev.filter(r => r.id !== id));
  };
  const bankTotal = data.reduce((s, r) => s + r.bankAmount, 0);
  const variance = systemTotal - (closingBalance + bankTotal);
  const transferTotal = transfers.reduce((s, r) => s + r.amount, 0);

  const handleSaveDraft = () => {
    setSaved(true);
    message.success('Draft saved');
    setTimeout(() => setSaved(false), 3000);
  };

  const handleComplete = () => {
    if (transferTotal > closingBalance) {
      message.error('Total transfer cannot exceed closing balance');
      return;
    }
    Modal.confirm({
      title: 'Complete reconciliation',
      content: 'This will lock the reconciliation and prevent further changes. Continue?',
      okText: 'Complete',
      okButtonProps: { danger: false },
      onOk: () => { setSaved(true); message.success('Reconciliation completed and locked'); setTimeout(() => setSaved(false), 3000); },
    });
  };

  return (
    <>
      <style>{`
        .rec-input .ant-input-number-input { text-align: right; }
      `}</style>
      <div style={{ background: nswTokens.grey.white, padding: `${nswTokens.spacing.md}px ${nswTokens.spacing.lg}px 0`, borderBottom: splitBorder }}>
        <Text type="secondary" style={{ fontSize: nswTokens.typography.size.md }}>Payment integrator / Reconciliation / </Text>
        <Text style={{ fontSize: nswTokens.typography.size.md }}>Import reconciliation</Text>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
          <Text strong style={{ fontSize: nswTokens.typography.size.xl }}>Import reconciliation</Text>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button icon={<SaveOutlined />} onClick={handleSaveDraft}>Save draft</Button>
            <Button type="primary" icon={<CheckCircleOutlined />} onClick={handleComplete}>Complete reconciliation</Button>
          </div>
        </div>
        <Tabs defaultActiveKey="current" style={{ marginTop: 8 }} items={[
          { key: 'current', label: 'Current' },
          { key: 'history', label: <span><HistoryOutlined /> Past reconciliations</span> },
        ]} onChange={setActiveTab} />
      </div>
      <div style={{ padding: 24 }}>
        {activeTab === 'history' ? (
          <Card style={{ borderRadius: nswTokens.borders.radius }}>
            <Table dataSource={savedHistory} rowKey="key" pagination={false} size="middle"
              onRow={(record) => ({ onClick: () => setHistoryDrawer(record), style: { cursor: 'pointer' } })}
              columns={[
                { title: 'Date', dataIndex: 'date', width: 120 },
                { title: 'Status', dataIndex: 'status', width: 120, render: (v: string) => <StatusBadge status={v} /> },
                { title: 'System total', dataIndex: 'systemTotal', align: 'right' as const },
                { title: 'Bank net', dataIndex: 'bankNet', align: 'right' as const },
                { title: 'Variance', dataIndex: 'variance', align: 'right' as const, render: (v: string) => <Text style={{ color: v === '$0.00' ? nswTokens.status.success : nswTokens.status.error }}>{v}</Text> },
                { title: 'Saved by', dataIndex: 'savedBy', ellipsis: true },
                { title: 'Saved at', dataIndex: 'savedAt', width: 160 },
              ]} />
          </Card>
        ) : (
        <>
          {/* Westpac Import Reconciliation summary */}
          <Card style={{ borderRadius: nswTokens.borders.radius, marginBottom: nswTokens.spacing.lg }}
            title={<Text strong style={{ fontSize: nswTokens.typography.size.lg }}>Import Reconciliation</Text>}
            variant="borderless" styles={{ header: { borderBottom: 'none', paddingBottom: 0 }, body: { paddingTop: 8 } }}>
            <Table<SummaryRow>
              dataSource={summaryData} rowKey="key" pagination={false} size="small" bordered
              defaultExpandAllRows
              columns={[
                { title: 'Source', dataIndex: 'source', width: 280 },
                { title: 'File timestamp', dataIndex: 'fileDate', width: 180,
                  render: (v: string, r: SummaryRow) => r.children ? <Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>({r.children.length} files)</Text> : v },
                { title: 'Amount', dataIndex: 'transaction', align: 'right' as const, width: 160,
                  render: (v: number) => fmtAud(v) },
                { title: 'Bulk Payments', dataIndex: 'bulkPayment', align: 'right' as const, width: 160,
                  render: (v: number | null) => v === null ? <Text type="secondary">N/A</Text> : fmtAud(v) },
                { title: 'Reconciled', dataIndex: 'reconciled', align: 'right' as const, width: 140,
                  render: (_: any, r: SummaryRow) => {
                    if (r.bulkPayment === null) return <Text type="secondary">N/A</Text>;
                    const diff = Math.round((r.transaction - r.bulkPayment) * 100) / 100;
                    return <Text style={{ color: Math.abs(diff) < 0.01 ? nswTokens.status.success : nswTokens.status.error }}>{fmtAud(diff)}</Text>;
                  },
                },
              ]}
              summary={() => {
                const txnTotal = summaryData.reduce((s, r) => s + r.transaction, 0);
                const bulkTotal = summaryData.filter(r => r.bulkPayment !== null).reduce((s, r) => s + (r.bulkPayment ?? 0), 0);
                return (
                  <Table.Summary fixed>
                    <Table.Summary.Row style={{ background: summaryRowBg }}>
                      <Table.Summary.Cell index={0}><Text strong>Total</Text></Table.Summary.Cell>
                      <Table.Summary.Cell index={1} />
                      <Table.Summary.Cell index={2} align="right"><Text strong>{fmtAud(txnTotal)}</Text></Table.Summary.Cell>
                      <Table.Summary.Cell index={3} align="right"><Text strong>{fmtAud(bulkTotal)}</Text></Table.Summary.Cell>
                      <Table.Summary.Cell index={4} align="right">
                        <Text strong style={{ color: Math.abs(txnTotal - bulkTotal) < 0.01 ? nswTokens.status.success : nswTokens.status.error }}>{fmtAud(txnTotal - bulkTotal)}</Text>
                      </Table.Summary.Cell>
                    </Table.Summary.Row>
                  </Table.Summary>
                );
              }}
            />
          </Card>


          {/* Reconciliation form */}
          <Card style={{ borderRadius: nswTokens.borders.radius, marginBottom: nswTokens.spacing.lg }}
            title={<Text strong style={{ fontSize: nswTokens.typography.size.lg }}>Shorts and overs</Text>}
            variant="borderless"
            styles={{ header: { borderBottom: 'none', paddingBottom: 0 }, body: { paddingTop: 8 } }}
            extra={saved ? <Tag icon={<CheckCircleOutlined />} color="success">Saved</Tag> : null}>
            {/* Header row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 170px 160px 160px 130px 40px', gap: 8, padding: '8px 0', borderBottom: splitBorder, marginBottom: 4 }}>
              <Text strong style={{ fontSize: nswTokens.typography.size.sm }}>Description</Text>
              <Text strong style={{ fontSize: nswTokens.typography.size.sm }}>File timestamp</Text>
              <Text strong style={{ fontSize: nswTokens.typography.size.sm, textAlign: 'right' }}>System</Text>
              <Text strong style={{ fontSize: nswTokens.typography.size.sm, textAlign: 'right' }}>Bank</Text>
              <Text strong style={{ fontSize: nswTokens.typography.size.sm, textAlign: 'right' }}>Variance</Text>
              <div />
            </div>

            {/* Data rows */}
            {data.map((r) => {
              const v = Math.round((r.systemAmount - r.bankAmount) * 100) / 100;
              const isNewRow = !initialData.find(d => d.id === r.id);
              return (
                <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '1fr 170px 160px 160px 130px 40px', gap: 8, padding: '6px 0', borderBottom: splitBorder, alignItems: 'center' }}>
                  {r.description === 'New entry' ? (
                    <input defaultValue={r.description} style={{ border: '1px solid #d9d9d9', borderRadius: 2, padding: '4px 8px', fontSize: nswTokens.typography.size.md, width: '100%' }}
                      onBlur={(e) => setData(prev => prev.map(row => row.id === r.id ? { ...row, description: e.target.value } : row))} />
                  ) : (
                    <Text style={{ fontSize: nswTokens.typography.size.md }}>{r.description}</Text>
                  )}
                  <Text type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>{r.fileDate}</Text>
                  <InputNumber className="rec-input" controls={false} value={r.systemAmount} precision={2} formatter={(v) => `$${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} parser={(v) => Number(v?.replace(/\$\s?|(,)/g, '') || 0)} style={{ width: '100%', textAlign: 'right' }}
                    onChange={(val) => updateRow(r.id, 'systemAmount', val)} />
                  <InputNumber className="rec-input" controls={false} value={r.bankAmount} precision={2} formatter={(v) => `$${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} parser={(v) => Number(v?.replace(/\$\s?|(,)/g, '') || 0)} style={{ width: '100%', textAlign: 'right' }}
                    onChange={(val) => updateRow(r.id, 'bankAmount', val)} />
                  <Text style={{ textAlign: 'right', fontSize: nswTokens.typography.size.md, color: Math.abs(v) > 0.01 ? nswTokens.status.error : nswTokens.status.success }}>{fmtAud(v)}</Text>
                  {isNewRow ? <Button type="text" danger size="small" icon={<DeleteOutlined />} onClick={() => deleteRow(r.id)} /> : <div />}
                </div>
              );
            })}

            {/* Total row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 170px 160px 160px 130px 40px', gap: 8, padding: '10px 0', marginTop: 0 }}>
              <Text strong>Total</Text>
              <div />
              <Text strong style={{ textAlign: 'right' }}>{fmtAud(systemTotal)}</Text>
              <Text strong style={{ textAlign: 'right' }}>{fmtAud(bankTotal)}</Text>
              <Text strong style={{ textAlign: 'right', color: Math.abs(variance) > 0.01 ? nswTokens.status.error : nswTokens.status.success }}>{fmtAud(variance)}</Text>
              <div />
            </div>
            <Button type="dashed" icon={<PlusOutlined />} onClick={addRow} style={{ marginTop: 12 }} block>Add row</Button>
          </Card>
          {/* Bank summary */}
          <Card style={{ borderRadius: nswTokens.borders.radius, marginBottom: nswTokens.spacing.lg }}>
            <Text strong style={{ fontSize: nswTokens.typography.size.lg, display: 'block', marginBottom: nswTokens.spacing.md }}>Bank statement</Text>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <div style={{ marginRight: 48 }}><Text type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>Account:&nbsp;&nbsp;</Text><Text>032-001 ****73</Text></div>
              <div style={{ marginRight: 48 }}><Text type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>Statement date:&nbsp;&nbsp;</Text><Text>19/03/2025</Text></div>
              <div style={{ marginRight: 48 }}><Text type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>System date:&nbsp;&nbsp;</Text><Text>{systemDate}</Text></div>
              <div style={{ display: 'flex', alignItems: 'center' }}><Text type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>Closing balance:&nbsp;&nbsp;</Text><InputNumber className="rec-input" controls={false} value={closingBalance} precision={2} formatter={(v) => `$${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} parser={(v) => Number(v?.replace(/\$\s?|(,)/g, '') || 0)} style={{ width: 180 }} onChange={(val) => setClosingBalance(val ?? 0)} /></div>
            </div>
          </Card>

          {/* Transfer */}
          <Card style={{ borderRadius: 4 }} variant="borderless" styles={{ header: { borderBottom: 'none', paddingBottom: 0 }, body: { paddingTop: 8 } }} title={<Text strong style={{ fontSize: 16 }}>Daily transfer calculation</Text>}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px 180px', gap: 8, padding: '8px 0', borderBottom: '1px solid #f0f0f0', marginBottom: 4 }}>
              <Text strong style={{ fontSize: nswTokens.typography.size.sm }}>Account name</Text>
              <Text strong style={{ fontSize: nswTokens.typography.size.sm }}>Account number</Text>
              <Text strong style={{ fontSize: nswTokens.typography.size.sm, textAlign: 'right' }}>Amount ($)</Text>
            </div>
            {transfers.map((t) => (
              <div key={t.id} style={{ display: 'grid', gridTemplateColumns: '1fr 180px 180px', gap: 8, padding: '6px 0', borderBottom: '1px solid #f0f0f0', alignItems: 'center' }}>
                <Text style={{ fontSize: 14 }}>{t.accountName}</Text>
                <Text type="secondary" style={{ fontSize: 14 }}>{t.accountNumber}</Text>
                <InputNumber className="rec-input" controls={false} value={t.amount} precision={2} formatter={(v) => `$${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} parser={(v) => Number(v?.replace(/\$\s?|(,)/g, '') || 0)} min={0} style={{ width: '100%', textAlign: 'right' }}
                  onChange={(val) => updateTransfer(t.id, val)} />
              </div>
            ))}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px 180px', gap: 8, padding: '10px 0', marginTop: 0 }}>
              <Text strong>Total transfer</Text>
              <div />
              <Text strong style={{ textAlign: 'right', color: transferTotal > closingBalance ? nswTokens.status.error : undefined }}>{fmtAud(transferTotal)}</Text>
            </div>
            {transferTotal > closingBalance && (
              <div style={{ padding: '8px 12px', background: nswTokens.status.errorBg, borderRadius: 4, marginBottom: 8 }}>
                <Text style={{ color: nswTokens.status.error, fontSize: nswTokens.typography.size.sm }}>Total transfer ({fmtAud(transferTotal)}) exceeds closing balance ({fmtAud(closingBalance)})</Text>
              </div>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px 180px', gap: 8, padding: '4px 0' }}>
              <Text type="secondary">Closing balance</Text>
              <div />
              <Text strong style={{ textAlign: 'right' }}>{fmtAud(closingBalance)}</Text>
            </div>
          </Card>
        </>
        )}
      </div>

      <Drawer title={historyDrawer ? 'Reconciliation — ' + historyDrawer.date : ''} open={!!historyDrawer} onClose={() => setHistoryDrawer(null)} width={520}>
        {historyDrawer && (
          <div>
            {[
              { label: 'Date', value: historyDrawer.date },
              { label: 'Status', value: historyDrawer.status },
              { label: 'System total', value: historyDrawer.systemTotal },
              { label: 'Bank net', value: historyDrawer.bankNet },
              { label: 'Variance', value: historyDrawer.variance },
              { label: 'Saved by', value: historyDrawer.savedBy },
              { label: 'Saved at', value: historyDrawer.savedAt },
            ].map((row) => (
              <div key={row.label} style={{ display: 'flex', borderBottom: '1px solid #f0f0f0', minHeight: 44 }}>
                <div style={{ width: 120, flexShrink: 0, padding: `${nswTokens.spacing.sm + 2}px ${nswTokens.spacing.md}px`, background: nswTokens.grey.offWhite }}><Text strong style={{ fontSize: nswTokens.typography.size.sm }}>{row.label}</Text></div>
                <div style={{ flex: 1, padding: `${nswTokens.spacing.sm + 2}px ${nswTokens.spacing.md}px`, textAlign: 'right' }}>
                  {row.label === 'Status' ? <StatusBadge status={row.value} /> :
                   row.label === 'Variance' ? <Text style={{ color: row.value === '$0.00' ? nswTokens.status.success : nswTokens.status.error }}>{row.value}</Text> :
                   <Text>{row.value}</Text>}
                </div>
              </div>
            ))}
          </div>
        )}
      </Drawer>
    </>
  );
}
