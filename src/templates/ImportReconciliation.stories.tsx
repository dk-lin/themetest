import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { InputNumber, Modal, message, Tabs } from 'antd';
import { SaveOutlined, CheckCircleOutlined, HistoryOutlined, PlusOutlined } from '@ant-design/icons';
import { NswCard } from '../components/NswCard';
import { NswButton } from '../components/NswButton';
import { NswTable } from '../components/NswTable';
import { NswTag } from '../components/NswTag';
import { NswDrawer } from '../components/NswDrawer';
import { NswText } from '../components/NswTypography';
import { nswTokens } from '../theme';
import PageShell from './_shared/PageShell';

const fmtAud = (v: number) => (v < 0 ? '-' : '') + '$' + Math.abs(v).toLocaleString('en-AU', { minimumFractionDigits: 2 });
const today = new Date();
const systemDate = String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear();
const closingBalance = 260242796.10;

type RecRow = { id: string; description: string; systemAmount: number; bankAmount: number; isDeduction?: boolean };
const initialData: RecRow[] = [
  { id: '1', description: 'Australia Post AP Invoices', systemAmount: 3121720.52, bankAmount: 5551187.85 },
  { id: '2', description: 'Australia Post AP Returns', systemAmount: 0, bankAmount: 0 },
  { id: '3', description: 'Service NSW Invoices', systemAmount: 12382.90, bankAmount: 112039.55 },
  { id: '4', description: 'Service NSW Deduct / Returns', systemAmount: 3134103.42, bankAmount: -5663227.40, isDeduction: true },
  { id: '5', description: 'Westpac Web Credit Card Invoices', systemAmount: 245891034.21, bankAmount: 0 },
  { id: '6', description: 'Westpac Web Credit Card Returns', systemAmount: -1245032.50, bankAmount: 0, isDeduction: true },
  { id: '7', description: 'Westpac IVR Credit Card Invoices', systemAmount: 6823441.08, bankAmount: 0 },
  { id: '8', description: 'Westpac IVR Credit Card Returns', systemAmount: -755662.52, bankAmount: 0, isDeduction: true },
  { id: '9', description: 'CC Surcharge running balance', systemAmount: 0, bankAmount: 0, isDeduction: true },
];

type TransferRow = { id: string; accountName: string; accountNumber: string; amount: number };
const initialTransfers: TransferRow[] = [
  { id: '1', accountName: 'Crown Consolidated', accountNumber: '***-*** ******50', amount: 260242531.84 },
  { id: '2', accountName: 'Crown Fund (FHOGS & Homebuilder)', accountNumber: '***-*** *****3575', amount: 264.26 },
  { id: '3', accountName: 'Invoice Services', accountNumber: '***-*** ******64', amount: 0 },
  { id: '4', accountName: 'Credit Card Surcharge', accountNumber: '***-*** *****3575', amount: 0 },
];

const savedHistory = [
  { key: '1', date: '19/03/2025', status: 'Reconciled', systemTotal: '$257,713,672.12', bankNet: '$257,713,672.12', variance: '$0.00', savedBy: 'demo@revenue.nsw.gov.au', savedAt: '19/03/2025 14:32' },
  { key: '2', date: '18/03/2025', status: 'Reconciled', systemTotal: '$198,456,231.45', bankNet: '$198,456,231.45', variance: '$0.00', savedBy: 'jane.smith@revenue.nsw.gov.au', savedAt: '18/03/2025 15:10' },
  { key: '3', date: '17/03/2025', status: 'Reconciled', systemTotal: '$312,890,112.67', bankNet: '$312,890,112.67', variance: '$0.00', savedBy: 'demo@revenue.nsw.gov.au', savedAt: '17/03/2025 14:45' },
  { key: '4', date: '14/03/2025', status: 'Reconciled', systemTotal: '$245,678,901.23', bankNet: '$245,678,901.23', variance: '$0.00', savedBy: 'john.doe@revenue.nsw.gov.au', savedAt: '14/03/2025 16:02' },
  { key: '5', date: '13/03/2025', status: 'Variance', systemTotal: '$189,234,567.89', bankNet: '$189,235,012.34', variance: '-$444.45', savedBy: 'jane.smith@revenue.nsw.gov.au', savedAt: '13/03/2025 15:30' },
];

const inputStyle: React.CSSProperties = { width: 180, textAlign: 'right' };

function ImportReconciliationPage() {
  const [data, setData] = useState(initialData);
  const [transfers, setTransfers] = useState(initialTransfers);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('current');
  const [historyDrawer, setHistoryDrawer] = useState<typeof savedHistory[0] | null>(null);

  const updateRow = (id: string, field: 'systemAmount' | 'bankAmount', value: number | null) => {
    setData(prev => prev.map(r => {
      if (r.id !== id) return r;
      let v = value ?? 0;
      if (r.isDeduction) v = -Math.abs(v);
      return { ...r, [field]: v };
    }));
  };
  const updateTransfer = (id: string, value: number | null) => {
    setTransfers(prev => prev.map(r => r.id === id ? { ...r, amount: value ?? 0 } : r));
  };
  const addRow = () => {
    setData(prev => [...prev, { id: String(Date.now()), description: 'New entry', systemAmount: 0, bankAmount: 0 }]);
  };

  const systemTotal = data.reduce((s, r) => s + r.systemAmount, 0);
  const bankTotal = data.reduce((s, r) => s + r.bankAmount, 0);
  const variance = systemTotal - (closingBalance + bankTotal);
  const transferTotal = transfers.reduce((s, r) => s + r.amount, 0);

  const handleSave = () => {
    Modal.confirm({
      title: 'Save reconciliation', content: 'Save and lock this reconciliation?', okText: 'Save',
      onOk: () => { setSaved(true); message.success('Reconciliation saved'); setTimeout(() => setSaved(false), 3000); },
    });
  };

  return (
    <PageShell
      selectedKey="import-reconciliation"
      breadcrumb={[{ label: 'Payment integrator' }, { label: 'Reconciliation' }, { label: 'Import reconciliation', active: true }]}
      title="Import reconciliation"
      headerExtra={<NswButton variant="primary" icon={<SaveOutlined />} onClick={handleSave}>Save reconciliation</NswButton>}
      headerTabs={
        <Tabs defaultActiveKey="current" style={{ marginTop: 8 }} items={[
          { key: 'current', label: 'Current' },
          { key: 'history', label: <span><HistoryOutlined /> Past reconciliations</span> },
        ]} onChange={setActiveTab} />
      }
    >
      <style>{`.rec-input .ant-input-number-input { text-align: right; }`}</style>

      {activeTab === 'history' ? (
        <NswCard style={{ borderRadius: 4 }}>
          <NswTable dataSource={savedHistory} rowKey="key" pagination={false} size="middle"
            onRow={(record) => ({ onClick: () => setHistoryDrawer(record), style: { cursor: 'pointer' } })}
            columns={[
              { title: 'Date', dataIndex: 'date', width: 120 },
              { title: 'Status', dataIndex: 'status', width: 120, render: (v: string) => <NswTag color={v === 'Reconciled' ? 'success' : 'warning'}>{v}</NswTag> },
              { title: 'System total', dataIndex: 'systemTotal', align: 'right' as const },
              { title: 'Bank net', dataIndex: 'bankNet', align: 'right' as const },
              { title: 'Variance', dataIndex: 'variance', align: 'right' as const, render: (v: string) => <NswText style={{ color: v === '$0.00' ? nswTokens.status.success : nswTokens.status.error }}>{v}</NswText> },
              { title: 'Saved by', dataIndex: 'savedBy', ellipsis: true },
              { title: 'Saved at', dataIndex: 'savedAt', width: 160 },
            ]} />
        </NswCard>
      ) : (<>
        {/* Bank summary */}
        <NswCard style={{ borderRadius: 4, marginBottom: 24 }}>
          <NswText strong style={{ fontSize: 16, display: 'block', marginBottom: 16 }}>Bank statement</NswText>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ marginRight: 48 }}><NswText type="secondary" style={{ fontSize: 13 }}>Account:&nbsp;&nbsp;</NswText><NswText>032-001 ****73</NswText></div>
            <div style={{ marginRight: 48 }}><NswText type="secondary" style={{ fontSize: 13 }}>Statement date:&nbsp;&nbsp;</NswText><NswText>19/03/2025</NswText></div>
            <div style={{ marginRight: 48 }}><NswText type="secondary" style={{ fontSize: 13 }}>System date:&nbsp;&nbsp;</NswText><NswText>{systemDate}</NswText></div>
            <div><NswText type="secondary" style={{ fontSize: 13 }}>Closing balance:&nbsp;&nbsp;</NswText><NswText strong>{fmtAud(closingBalance)}</NswText></div>
          </div>
        </NswCard>

        {/* Reconciliation form */}
        <NswCard style={{ borderRadius: 4, marginBottom: 24 }} title={<NswText strong style={{ fontSize: 16 }}>Reconciliation</NswText>}
          variant="borderless" styles={{ header: { borderBottom: 'none' } }}
          extra={saved ? <NswTag icon={<CheckCircleOutlined />} color="success">Saved</NswTag> : null}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px 180px 140px', gap: 8, padding: '8px 0', borderBottom: '1px solid #f0f0f0', marginBottom: 4 }}>
            <NswText strong style={{ fontSize: 13 }}>Description</NswText>
            <NswText strong style={{ fontSize: 13, textAlign: 'right' }}>System ($)</NswText>
            <NswText strong style={{ fontSize: 13, textAlign: 'right' }}>Bank ($)</NswText>
            <NswText strong style={{ fontSize: 13, textAlign: 'right' }}>Variance ($)</NswText>
          </div>
          {data.map((r) => {
            const v = Math.round((r.systemAmount - r.bankAmount) * 100) / 100;
            return (
              <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '1fr 180px 180px 140px', gap: 8, padding: '6px 0', borderBottom: '1px solid #f0f0f0', alignItems: 'center' }}>
                {r.description === 'New entry' ? (
                  <input defaultValue={r.description} style={{ border: '1px solid #d9d9d9', borderRadius: 2, padding: '4px 8px', fontSize: 14, width: '100%' }}
                    onBlur={(e) => setData(prev => prev.map(row => row.id === r.id ? { ...row, description: e.target.value } : row))} />
                ) : (
                  <NswText style={{ fontSize: 14 }}>{r.description}</NswText>
                )}
                <InputNumber className="rec-input" controls={false} value={r.systemAmount} precision={2} style={inputStyle} onChange={(val) => updateRow(r.id, 'systemAmount', val)} />
                <InputNumber className="rec-input" controls={false} value={r.bankAmount} precision={2} style={inputStyle} onChange={(val) => updateRow(r.id, 'bankAmount', val)} />
                <NswText style={{ textAlign: 'right', fontSize: 14, color: Math.abs(v) > 0.01 ? nswTokens.status.error : nswTokens.status.success }}>{fmtAud(v)}</NswText>
              </div>
            );
          })}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px 180px 140px', gap: 8, padding: '10px 0' }}>
            <NswText strong>Total</NswText>
            <NswText strong style={{ textAlign: 'right' }}>{fmtAud(systemTotal)}</NswText>
            <NswText strong style={{ textAlign: 'right' }}>{fmtAud(bankTotal)}</NswText>
            <NswText strong style={{ textAlign: 'right', color: Math.abs(variance) > 0.01 ? nswTokens.status.error : nswTokens.status.success }}>{fmtAud(variance)}</NswText>
          </div>
          <NswButton variant="secondary" icon={<PlusOutlined />} onClick={addRow} style={{ marginTop: 12 }} block>Add row</NswButton>
        </NswCard>

        {/* Transfer */}
        <NswCard style={{ borderRadius: 4 }} variant="borderless" styles={{ header: { borderBottom: 'none' } }} title={<NswText strong style={{ fontSize: 16 }}>Daily transfer calculation</NswText>}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px 180px', gap: 8, padding: '8px 0', borderBottom: '1px solid #f0f0f0', marginBottom: 4 }}>
            <NswText strong style={{ fontSize: 13 }}>Account name</NswText>
            <NswText strong style={{ fontSize: 13 }}>Account number</NswText>
            <NswText strong style={{ fontSize: 13, textAlign: 'right' }}>Amount ($)</NswText>
          </div>
          {transfers.map((t) => (
            <div key={t.id} style={{ display: 'grid', gridTemplateColumns: '1fr 180px 180px', gap: 8, padding: '6px 0', borderBottom: '1px solid #f0f0f0', alignItems: 'center' }}>
              <NswText style={{ fontSize: 14 }}>{t.accountName}</NswText>
              <NswText type="secondary" style={{ fontSize: 14 }}>{t.accountNumber}</NswText>
              <InputNumber className="rec-input" controls={false} value={t.amount} precision={2} min={0} style={inputStyle} onChange={(val) => updateTransfer(t.id, val)} />
            </div>
          ))}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px 180px', gap: 8, padding: '10px 0' }}>
            <NswText strong>Total transfer</NswText><div /><NswText strong style={{ textAlign: 'right' }}>{fmtAud(transferTotal)}</NswText>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px 180px', gap: 8, padding: '4px 0' }}>
            <NswText type="secondary">Closing balance</NswText><div /><NswText strong style={{ textAlign: 'right' }}>{fmtAud(closingBalance)}</NswText>
          </div>
        </NswCard>
      </>)}

      <NswDrawer title={historyDrawer ? 'Reconciliation — ' + historyDrawer.date : ''} open={!!historyDrawer} onClose={() => setHistoryDrawer(null)} width={520}>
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
                <div style={{ width: 120, flexShrink: 0, padding: '10px 16px', background: '#fafafa' }}><NswText strong style={{ fontSize: 13 }}>{row.label}</NswText></div>
                <div style={{ flex: 1, padding: '10px 16px', textAlign: 'right' }}>
                  {row.label === 'Status' ? <NswTag color={row.value === 'Reconciled' ? 'success' : 'warning'}>{row.value}</NswTag> :
                   row.label === 'Variance' ? <NswText style={{ color: row.value === '$0.00' ? nswTokens.status.success : nswTokens.status.error }}>{row.value}</NswText> :
                   <NswText>{row.value}</NswText>}
                </div>
              </div>
            ))}
          </div>
        )}
      </NswDrawer>
    </PageShell>
  );
}

const meta: Meta = {
  title: 'Payment Integrator Demo/Import Reconciliation',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const Default: StoryObj = { render: () => <ImportReconciliationPage /> };
