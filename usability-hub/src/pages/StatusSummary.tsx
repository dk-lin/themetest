import { Card, Badge, Table, Typography, Alert, Button, Tag } from 'antd';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckOutlined, RightOutlined, ExclamationOutlined } from '@ant-design/icons';
import { nswTokens } from '../theme';

const { Text } = Typography;

function StatRow({ label, value, badge, color }: { label: string; value: string | number; badge?: boolean; color?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
      <Text style={{ fontSize: 14 }}>{label}</Text>
      <Text style={{ fontSize: 14, color: badge ? nswTokens.status.error : color || undefined, fontWeight: badge ? 600 : undefined }}>{value}</Text>
    </div>
  );
}

function SummaryStatCard({ title, rows, to, navigate }: { title: string; rows: { label: string; value: string | number; badge?: boolean; color?: string }[]; to?: string; navigate?: (path: string) => void }) {
  const isClickable = !!(to && navigate);
  return (
    <Card hoverable={isClickable} onClick={isClickable ? () => navigate(to) : undefined} style={{ borderRadius: 4, height: '100%', display: 'flex', flexDirection: 'column', cursor: isClickable ? 'pointer' : 'default' }} styles={{ body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' } }}>
      <Text strong style={{ fontSize: 16, display: 'block', marginBottom: 'auto', paddingBottom: 16 }}>{title}</Text>
      {rows.map((r) => <StatRow key={r.label} {...r} />)}
    </Card>
  );
}

function ActionItemRow({ label, done, warning }: { label: string; done: boolean; warning?: boolean }) {
  const bg = warning ? nswTokens.status.warning : done ? nswTokens.status.success : nswTokens.grey['04'];
  const iconColor = warning ? '#fff' : done ? '#fff' : nswTokens.grey['03'];
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
      <Text style={{ fontSize: 14 }}>{label}</Text>
      <span style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: 18, height: 18, borderRadius: '50%',
        backgroundColor: bg,
      }}>
        {warning
          ? <ExclamationOutlined style={{ fontSize: 10, color: iconColor }} />
          : <CheckOutlined style={{ fontSize: 10, color: iconColor }} />}
      </span>
    </div>
  );
}

/* ── Status pill ── */
const statusPillStyle: Record<string, { color: string; bg: string }> = {
  IMPORTED: { color: nswTokens.status.success, bg: nswTokens.status.successBg },
  EXPORTED: { color: nswTokens.status.info, bg: nswTokens.status.infoBg },
  MISSING: { color: nswTokens.status.warning, bg: nswTokens.status.warningBg },
  ERROR: { color: nswTokens.status.error, bg: nswTokens.status.errorBg },
};

function FileStatusPill({ status }: { status: string }) {
  const s = statusPillStyle[status] || statusPillStyle.IMPORTED;
  return <Tag style={{ color: s.color, backgroundColor: s.bg, border: 'none', borderRadius: 4, padding: '2px 8px', fontWeight: 600, fontSize: 11, margin: 0 }}>{status}</Tag>;
}

/* ── Files received data ── */
type SourceRow = { key: string; source: string; status: 'IMPORTED' | 'EXPORTED' | 'MISSING' | 'ERROR'; count: number; amount: number; children?: SourceRow[] };

const fmtAud = (v: number) => '$' + v.toLocaleString('en-AU', { minimumFractionDigits: 2 });

const baseSourceFiles: SourceRow[] = [
  { key: '1', source: 'Direct Credit', status: 'IMPORTED', count: 789, amount: 12450230.10 },
  { key: '2', source: 'Australia Post - Invoices', status: 'IMPORTED', count: 4426, amount: 1077623.30 },
  { key: '3', source: 'Australia Post - Returns', status: 'IMPORTED', count: 12, amount: 45230.10 },
  { key: '4', source: 'BPAY - Invoices', status: 'IMPORTED', count: 1846, amount: 8561694.06 },
  { key: '5', source: 'BPAY - Returns', status: 'IMPORTED', count: 2, amount: 892371.29 },
  { key: '6', source: 'Direct Debit', status: 'IMPORTED', count: 1234, amount: 3171037.52 },
  { key: '7', source: 'Web Credit Card - Invoices', status: 'IMPORTED', count: 54, amount: 2076689.83 },
  { key: '8', source: 'Web Credit Card - Returns', status: 'IMPORTED', count: 3, amount: 12450.00 },
  { key: '9', source: 'IVR Credit Card - Invoices', status: 'IMPORTED', count: 38, amount: 218899.00 },
  { key: '10', source: 'IVR Credit Card - Returns', status: 'IMPORTED', count: 1, amount: 3200.00 },
  { key: '11', source: 'Service NSW - Invoices', status: 'IMPORTED', count: 156, amount: 37358.35 },
  { key: '12', source: 'Other', status: 'IMPORTED', count: 28, amount: 95400.00, children: [
    { key: '12-1', source: 'Gaming Sweep', status: 'IMPORTED', count: 15, amount: 72000.00 },
    { key: '12-2', source: 'Misc', status: 'IMPORTED', count: 13, amount: 23400.00 },
  ]},
];

export default function StatusSummary({ defaultAlert }: { defaultAlert?: boolean } = {}) {
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(() => {
    const s = sessionStorage.getItem('pi_scenario') || 'happy';
    return defaultAlert || s === 'file-error';
  });
  const [scenario, setScenario] = useState(() => sessionStorage.getItem('pi_scenario') || 'happy');

  useEffect(() => {
    const scenarioHandler = () => {
      const s = sessionStorage.getItem('pi_scenario') || 'happy';
      setScenario(s);
      setShowAlert(s === 'file-error');
    };
    window.addEventListener('pi_scenario_change', scenarioHandler);
    return () => window.removeEventListener('pi_scenario_change', scenarioHandler);
  }, []);

  // Derive source files based on scenario
  const sourceFiles: SourceRow[] = baseSourceFiles.map(f => {
    if (f.source === 'BPAY - Invoices') {
      if (scenario === 'file-error') return { ...f, status: 'ERROR' as const };
      if (scenario === 'file-missing') return { ...f, status: 'MISSING' as const, count: 0, amount: 0 };
    }
    if (f.source === 'Service NSW - Invoices' && scenario === 'late-files') {
      return { ...f, status: 'MISSING' as const, count: 0, amount: 0 };
    }
    // Empty file scenario — Direct Debit received with 0 transactions
    if (f.source === 'Direct Debit' && scenario === 'empty-file') {
      return { ...f, count: 0, amount: 0 };
    }
    // Multiple files scenario — IVR and Web Credit Card have multiple files
    if (scenario === 'multi-files') {
      if (f.source === 'IVR Credit Card - Invoices') {
        return { ...f, count: 72, amount: 437798.00, children: [
          { key: '9-1', source: 'IVR_INV_20250320.csv', status: 'IMPORTED' as const, count: 38, amount: 218899.00 },
          { key: '9-2', source: 'IVR_INV_20250319.csv', status: 'IMPORTED' as const, count: 34, amount: 218899.00 },
        ]};
      }
      if (f.source === 'Web Credit Card - Invoices') {
        return { ...f, count: 112, amount: 4153379.66, children: [
          { key: '7-1', source: 'WCC_INV_20250320.csv', status: 'IMPORTED' as const, count: 54, amount: 2076689.83 },
          { key: '7-2', source: 'WCC_INV_20250319.csv', status: 'IMPORTED' as const, count: 58, amount: 2076689.83 },
        ]};
      }
    }
    if (scenario === 'exported') return f.children
      ? { ...f, status: 'EXPORTED' as const, children: f.children.map(c => ({ ...c, status: 'EXPORTED' as const })) }
      : { ...f, status: 'EXPORTED' as const };
    return f;
  });

  // Flatten for counts
  const allFlat = sourceFiles.flatMap(f => f.children ? f.children : [f]);
  const fileCount = allFlat.filter(f => f.status !== 'MISSING').length;
  const importedCount = allFlat.filter(f => f.status === 'IMPORTED').length;
  const exportedFileCount = allFlat.filter(f => f.status === 'EXPORTED').length;
  const errorCount = allFlat.filter(f => f.status === 'ERROR').length;
  const missingCount = allFlat.filter(f => f.status === 'MISSING').length;
  const hasErrors = errorCount > 0 || missingCount > 0;
  const importedValue = allFlat.filter(f => f.status === 'IMPORTED').reduce((s, f) => s + f.amount, 0);
  const fmtVal = (v: number) => '$' + v.toLocaleString('en-AU', { minimumFractionDigits: 2 });

  const isExported = scenario === 'exported';
  const carriedOverErrors = isExported ? 0 : 157;
  const errorsTodayCount = isExported ? 200 : 0;
  const totalErrors = carriedOverErrors + errorsTodayCount;
  const errorsValue = isExported ? '$254,444.35' : '$3,116,000.00';
  const exportedValue = isExported ? fmtVal(importedValue - 254444.35) : '$0.00';
  const exportedTxnCount = isExported ? allFlat.reduce((s, f) => s + f.count, 0) - 200 : 0;

  const sourceColumns = [
    { title: 'Source', dataIndex: 'source', key: 'source', width: '35%' },
    { title: 'Status', dataIndex: 'status', key: 'status', width: '15%', align: 'center' as const,
      render: (v: string) => <FileStatusPill status={v} /> },
    { title: 'Tx Count', dataIndex: 'count', key: 'count', align: 'right' as const, width: '20%',
      render: (v: number) => v.toLocaleString() },
    { title: 'Amount', dataIndex: 'amount', key: 'amount', align: 'right' as const, width: '30%',
      render: (v: number) => fmtAud(v) },
  ];

  const totalCount = sourceFiles.reduce((s, f) => s + f.count, 0);
  const totalAmount = sourceFiles.reduce((s, f) => s + f.amount, 0);

  return (
    <>
      <div style={{ background: '#fff', padding: '16px 24px', borderBottom: '1px solid #f0f0f0' }}>
        <Text type="secondary" style={{ fontSize: 14 }}>Payment integrator / </Text>
        <Text style={{ fontSize: 14 }}>Status</Text>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
          <Text strong style={{ fontSize: 20 }}>Status</Text>
          <Badge status="success" text="Pipeline health" />
        </div>
      </div>
      <div style={{ padding: 24 }}>

      {showAlert && <Alert
        type="error" showIcon closable
        style={{ marginBottom: 24, borderRadius: 4 }}
        message="File processing error"
        description={<div>BPAY_INV_20250320_064300.txt failed import — ERROR 5001: Line length &gt; 200 at line 1,847. 495 records rejected.<br /><a onClick={() => navigate('/operations/file-management')} style={{ marginTop: 4, display: 'inline-block' }}>View in File Management</a></div>}
      />}

      <style>{`
        .status-cards { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 1fr; gap: 16px; margin-bottom: 24px; }
        @media (max-width: 1199px) { .status-cards { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 767px) { .status-cards { grid-template-columns: 1fr; grid-auto-rows: auto; } }
      `}</style>
      <div className="status-cards">
        <Card style={{ borderRadius: 4, display: 'flex', flexDirection: 'column' }} styles={{ body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' } }}>
          <Text strong style={{ fontSize: 16, display: 'block', marginBottom: 'auto', paddingBottom: 16 }}>Action Items</Text>
          <ActionItemRow label="Import" done={importedCount + exportedFileCount > 0} warning={hasErrors} />
          <ActionItemRow label="Primary export" done={isExported} />
          <ActionItemRow label="Secondary export" done={false} />
        </Card>
        <SummaryStatCard title="Files" to="/operations/file-management" navigate={navigate} rows={[
          { label: 'Received', value: fileCount },
          { label: 'Imported', value: importedCount + exportedFileCount },
          { label: 'Exported', value: exportedFileCount },
          { label: 'Errors', value: errorCount, color: errorCount > 0 ? nswTokens.status.error : undefined },
        ]} />
        <SummaryStatCard title="Transactions" to="/reports/transactions" navigate={navigate} rows={[
          { label: 'Imported', value: allFlat.filter(f => f.status === 'IMPORTED' || f.status === 'EXPORTED').reduce((s, f) => s + f.count, 0).toLocaleString() },
          { label: 'Exported', value: exportedTxnCount.toLocaleString() },
          { label: 'Errors', value: String(totalErrors), color: totalErrors > 0 ? nswTokens.status.error : undefined },
          { label: 'Bank DR', value: '12', color: nswTokens.status.warning },
        ]} />
        <SummaryStatCard title="Totals" to="/reconciliation/import" navigate={navigate} rows={[
          { label: 'Imported', value: fmtVal(importedValue) },
          { label: 'Exported', value: exportedValue },
          { label: 'Errors', value: errorsValue, color: nswTokens.status.error },
          { label: 'Bank DR', value: '-$45,230.10', color: nswTokens.status.warning },
        ]} />
        <Card hoverable onClick={() => navigate('/operations/error-resolution')} style={{ borderRadius: 4, display: 'flex', flexDirection: 'column', cursor: 'pointer' }} styles={{ body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' } }}>
          <Text strong style={{ fontSize: 16, display: 'block', marginBottom: 'auto', paddingBottom: 16 }}>Error Resolution</Text>
          <StatRow label="New errors" value={errorsTodayCount} color={errorsTodayCount > 0 ? nswTokens.status.error : undefined} />
          <StatRow label="Existing errors" value={carriedOverErrors} color={carriedOverErrors > 0 ? nswTokens.status.error : undefined} />
          <StatRow label="Over 60 days" value={Math.floor(carriedOverErrors * 0.4)} color={nswTokens.status.warning} />
        </Card>
        <Card style={{ borderRadius: 4, display: 'flex', flexDirection: 'column' }} styles={{ body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' } }}>
          <Text strong style={{ fontSize: 16, display: 'block', marginBottom: 'auto', paddingBottom: 16 }}>Awaiting Export</Text>
          <StatRow label="Count" value={allFlat.filter(f => f.status === 'IMPORTED').reduce((s, f) => s + f.count, 0).toLocaleString()} />
          <StatRow label="Amount" value={fmtVal(importedValue)} />
        </Card>
      </div>

      <Card style={{ borderRadius: 4 }}
        variant="borderless"
        styles={{ header: { borderBottom: 'none', paddingBottom: 0, paddingTop: 24 } }}
        title={<div><Text strong style={{ fontSize: 14 }}>Files received</Text><br /><Text type="secondary" style={{ fontSize: 13, fontWeight: 'normal' }}>Payment files received today by source.</Text></div>}
      >
        <style>{`.files-zebra .ant-table-row:nth-child(even) > td { background: #FAFAFA; }`}</style>
        <Table
          className="files-zebra"
          bordered
          dataSource={sourceFiles}
          columns={sourceColumns}
          pagination={false}
          size="small"
          rowKey="key"
          defaultExpandAllRows
          summary={() => (
            <Table.Summary fixed>
              <Table.Summary.Row style={{ background: '#F2F2F2' }}>
                <Table.Summary.Cell index={0} colSpan={2}><Text strong>Total</Text></Table.Summary.Cell>
                <Table.Summary.Cell index={2} align="right"><Text strong>{totalCount.toLocaleString()}</Text></Table.Summary.Cell>
                <Table.Summary.Cell index={3} align="right"><Text strong>{fmtAud(totalAmount)}</Text></Table.Summary.Cell>
              </Table.Summary.Row>
            </Table.Summary>
          )}
        />
      </Card>

      </div>
    </>
  );
}
