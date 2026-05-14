import { NswCard as Card, NswTable as Table, NswText as Text, NswAlert as Alert, NswButton as Button, NswTooltip as Tooltip } from '../../../src/components';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckOutlined, ExclamationOutlined } from '../../../src/components';
import { nswTokens, summaryRowBg } from '../theme';
import StatusBadge from '../components/StatusBadge';
import PageHeader from '../components/PageHeader';

function StatRow({ label, value, badge, color }: { label: string; value: string | number; badge?: boolean; color?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: `${nswTokens.spacing.xs}px 0` }}>
      <Text style={{ fontSize: nswTokens.typography.size.md, fontWeight: nswTokens.typography.weight.regular, color: nswTokens.grey['02'] }}>{label}</Text>
      <Text style={{ fontSize: nswTokens.typography.size.md, fontWeight: nswTokens.typography.weight.regular, color: badge ? nswTokens.status.error : color || nswTokens.grey['01'] }}>{value}</Text>
    </div>
  );
}

function SummaryStatCard({ title, rows, to, navigate }: { title: string; rows: { label: string; value: string | number; badge?: boolean; color?: string }[]; to?: string; navigate?: (path: string) => void }) {
  const isClickable = !!(to && navigate);
  return (
    <Card hoverable={isClickable} onClick={isClickable ? () => navigate(to) : undefined} style={{ borderRadius: nswTokens.borders.radius, height: '100%', display: 'flex', flexDirection: 'column', cursor: isClickable ? 'pointer' : 'default' }} styles={{ body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' } }}>
      <Text style={{ fontSize: nswTokens.typography.size.md, fontWeight: nswTokens.typography.weight.semibold, color: nswTokens.grey['01'], display: 'block', marginBottom: 'auto', paddingBottom: nswTokens.spacing.sm }}>{title}</Text>
      {rows.map((r) => <StatRow key={r.label} {...r} />)}
    </Card>
  );
}

function ActionItemRow({ label, done, warning, completedAt }: { label: string; done: boolean; warning?: boolean; completedAt?: string }) {
  const bg = warning ? nswTokens.status.warning : done ? nswTokens.status.success : nswTokens.grey['04'];
  const iconColor = warning ? nswTokens.grey.white : done ? nswTokens.grey.white : nswTokens.grey['03'];
  const icon = (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      width: nswTokens.spacing.md + 2, height: nswTokens.spacing.md + 2, borderRadius: '50%',
      backgroundColor: bg,
    }}>
      {warning
        ? <ExclamationOutlined style={{ fontSize: nswTokens.typography.size.xs - 2, color: iconColor }} />
        : <CheckOutlined style={{ fontSize: nswTokens.typography.size.xs - 2, color: iconColor }} />}
    </span>
  );
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: `${nswTokens.spacing.xs}px 0` }}>
      <Text style={{ fontSize: nswTokens.typography.size.md, fontWeight: nswTokens.typography.weight.regular, color: nswTokens.grey['02'] }}>{label}</Text>
      {done && completedAt ? <Tooltip title={`Completed: ${completedAt}`}>{icon}</Tooltip> : icon}
    </div>
  );
}

/* ── Files received data ── */
type SourceRow = { key: string; source: string; status: 'Imported' | 'Exported' | 'Missing' | 'Error'; count: number; amount: number; children?: SourceRow[] };

const fmtAud = (v: number) => '$' + v.toLocaleString('en-AU', { minimumFractionDigits: 2 });

const baseSourceFiles: SourceRow[] = [
  { key: '1', source: 'Direct Credit', status: 'Imported', count: 789, amount: 12450230.10 },
  { key: '2', source: 'Australia Post - Invoices', status: 'Imported', count: 4426, amount: 1077623.30 },
  { key: '3', source: 'Australia Post - Returns', status: 'Imported', count: 12, amount: 45230.10 },
  { key: '4', source: 'BPAY - Invoices', status: 'Imported', count: 1846, amount: 8561694.06 },
  { key: '5', source: 'BPAY - Returns', status: 'Imported', count: 2, amount: 892371.29 },
  { key: '6', source: 'Direct Debit', status: 'Imported', count: 1234, amount: 3171037.52 },
  { key: '7', source: 'Web Credit Card - Invoices', status: 'Imported', count: 54, amount: 2076689.83 },
  { key: '8', source: 'Web Credit Card - Returns', status: 'Imported', count: 3, amount: 12450.00 },
  { key: '9', source: 'IVR Credit Card - Invoices', status: 'Imported', count: 38, amount: 218899.00 },
  { key: '10', source: 'IVR Credit Card - Returns', status: 'Imported', count: 1, amount: 3200.00 },
  { key: '11', source: 'Service NSW - Invoices', status: 'Imported', count: 156, amount: 37358.35 },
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

  const isExported = scenario === 'exported';
  const isPreImport = scenario === 'pre-import';

  // Derive source files based on scenario
  const sourceFiles: SourceRow[] = isPreImport
    ? baseSourceFiles.map(f => ({ ...f, status: 'Missing' as const, count: 0, amount: 0 }))
    : baseSourceFiles.map(f => {
    if (f.source === 'BPAY - Invoices') {
      if (scenario === 'file-error') return { ...f, status: 'Error' as const };
      if (scenario === 'file-missing') return { ...f, status: 'Missing' as const, count: 0, amount: 0 };
    }
    if (f.source === 'Service NSW - Invoices' && scenario === 'late-files') {
      return { ...f, status: 'Missing' as const, count: 0, amount: 0 };
    }
    // Empty file scenario — IVR and Web Credit Card received with 0 transactions
    if (scenario === 'empty-file') {
      if (f.source === 'IVR Credit Card - Invoices') return { ...f, count: 0, amount: 0 };
      if (f.source === 'Web Credit Card - Invoices') return { ...f, count: 0, amount: 0 };
    }
    // Multiple files scenario — Direct Debit has multiple files
    if (scenario === 'multi-files') {
      if (f.source === 'Direct Debit') {
        return { ...f, count: 2468, amount: 6342075.04, children: [
          { key: '6-1', source: 'DD_20250320.csv', status: 'Imported' as const, count: 1234, amount: 3171037.52 },
          { key: '6-2', source: 'DD_20250319.csv', status: 'Imported' as const, count: 1234, amount: 3171037.52 },
        ]};
      }
    }
    if (scenario === 'exported') return f.children
      ? { ...f, status: 'Exported' as const, children: f.children.map(c => ({ ...c, status: 'Exported' as const })) }
      : { ...f, status: 'Exported' as const };
    return f;
  });

  // Flatten for counts
  const allFlat = sourceFiles.flatMap(f => f.children ? f.children : [f]);
  const fileCount = allFlat.filter(f => f.status !== 'Missing').length;
  const importedCount = allFlat.filter(f => f.status === 'Imported').length;
  const exportedFileCount = allFlat.filter(f => f.status === 'Exported').length;
  const errorCount = allFlat.filter(f => f.status === 'Error').length;
  const missingCount = allFlat.filter(f => f.status === 'Missing').length;
  const hasErrors = !isPreImport && (errorCount > 0 || missingCount > 0);
  const importedValue = allFlat.filter(f => f.status === 'Imported').reduce((s, f) => s + f.amount, 0);
  const fmtVal = (v: number) => '$' + v.toLocaleString('en-AU', { minimumFractionDigits: 2 });

  const carriedOverErrors = isExported ? 0 : 120;
  const errorsTodayCount = isPreImport ? 0 : isExported ? 166 : 46;
  const totalErrors = carriedOverErrors + errorsTodayCount;
  const errorsValue = isExported ? '$254,444.35' : '$3,116,000.00';
  const exportedValue = isExported ? fmtVal(importedValue - 254444.35) : '$0.00';
  const exportedTxnCount = isExported ? allFlat.reduce((s, f) => s + f.count, 0) - 200 : 0;

  const sourceColumns = [
    { title: 'Source', dataIndex: 'source', key: 'source', width: '40%' },
    { title: 'Status', dataIndex: 'status', key: 'status', width: '20%',
      render: (v: string) => isPreImport ? <Text type="secondary">—</Text> : <StatusBadge status={v} /> },
    { title: 'Count', dataIndex: 'count', key: 'count', align: 'right' as const, width: '15%',
      render: (v: number) => v.toLocaleString() },
    { title: 'Total', dataIndex: 'amount', key: 'amount', align: 'right' as const, width: '25%',
      render: (v: number) => fmtAud(v) },
  ];

  const totalCount = sourceFiles.reduce((s, f) => s + f.count, 0);
  const totalAmount = sourceFiles.reduce((s, f) => s + f.amount, 0);

  return (
    <>
      <PageHeader breadcrumb="Payment integrator / Status" title="Status" />
      <div style={{ padding: 24 }}>

      {showAlert && <Alert
        type="error" showIcon closable
        style={{ marginBottom: nswTokens.spacing.lg, borderRadius: nswTokens.borders.radius }}
        message="File processing error"
        description={<div>BPAY_INV_20250320_064300.txt failed import — ERROR 5001: Line length &gt; 200 at line 1,847. 495 records rejected.<br /><a onClick={() => navigate('/operations/file-management')} style={{ marginTop: 4, display: 'inline-block' }}>View in File Management</a></div>}
      />}

      <style>{`
        .status-cards { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 1fr; gap: ${nswTokens.spacing.md}px; margin-bottom: ${nswTokens.spacing.lg}px; }
        @media (max-width: 1199px) { .status-cards { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 767px) { .status-cards { grid-template-columns: 1fr; grid-auto-rows: auto; } }
      `}</style>
      <div className="status-cards">
          <Card style={{ borderRadius: nswTokens.borders.radius, display: 'flex', flexDirection: 'column' }} styles={{ body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' } }}>
            <Text style={{ fontSize: nswTokens.typography.size.md, fontWeight: nswTokens.typography.weight.semibold, color: nswTokens.grey['01'], display: 'block', marginBottom: 'auto', paddingBottom: nswTokens.spacing.sm }}>Action Items</Text>
            <ActionItemRow label="Import" done={importedCount + exportedFileCount > 0} warning={hasErrors} completedAt={importedCount + exportedFileCount > 0 ? '20/03/2025 06:45:00' : undefined} />
            <ActionItemRow label="Primary export" done={isExported} completedAt={isExported ? '20/03/2025 18:30:00' : undefined} />
            <ActionItemRow label="Secondary export" done={false} />
          </Card>
          <SummaryStatCard title="Files" to="/operations/file-management" navigate={navigate} rows={[
            { label: 'Received', value: isPreImport ? '—' : fileCount },
            { label: 'Imported', value: isPreImport ? '—' : importedCount + exportedFileCount },
            { label: 'Exported', value: isPreImport ? '—' : exportedFileCount },
            { label: 'Errors', value: isPreImport ? '—' : errorCount, color: errorCount > 0 && !isPreImport ? nswTokens.status.error : undefined },
          ]} />
          <SummaryStatCard title="Transactions" to="/reports/transactions" navigate={navigate} rows={[
            { label: 'Imported', value: isPreImport ? '—' : allFlat.filter(f => f.status === 'Imported' || f.status === 'Exported').reduce((s, f) => s + f.count, 0).toLocaleString() },
            { label: 'Exported', value: isPreImport ? '—' : exportedTxnCount.toLocaleString() },
            { label: "Today's errors", value: isPreImport ? '—' : String(errorsTodayCount), color: errorsTodayCount > 0 && !isPreImport ? nswTokens.status.error : undefined },
            { label: 'Bank DR', value: isPreImport ? '—' : '12', color: !isPreImport ? nswTokens.status.warning : undefined },
          ]} />
          <SummaryStatCard title="Totals" to="/reconciliation/import" navigate={navigate} rows={[
            { label: 'Imported', value: isPreImport ? '—' : fmtVal(importedValue) },
            { label: 'Exported', value: isPreImport ? '—' : exportedValue },
            { label: "Today's errors", value: isPreImport ? '—' : errorsValue, color: !isPreImport ? nswTokens.status.error : undefined },
            { label: 'Bank DR', value: isPreImport ? '—' : '$45,230.10', color: !isPreImport ? nswTokens.status.warning : undefined },
          ]} />
          <Card hoverable onClick={() => navigate('/operations/error-resolution')} style={{ borderRadius: nswTokens.borders.radius, display: 'flex', flexDirection: 'column', cursor: 'pointer' }} styles={{ body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' } }}>
            <Text style={{ fontSize: nswTokens.typography.size.md, fontWeight: nswTokens.typography.weight.semibold, color: nswTokens.grey['01'], display: 'block', marginBottom: 'auto', paddingBottom: nswTokens.spacing.sm }}>Error Resolution</Text>
            <StatRow label="Today's errors" value={errorsTodayCount} color={errorsTodayCount > 0 ? nswTokens.status.error : undefined} />
            <StatRow label="Carried over" value={carriedOverErrors} color={carriedOverErrors > 0 ? nswTokens.status.error : undefined} />
            <StatRow label="Over 90 days" value={Math.floor(carriedOverErrors * 0.4)} color={nswTokens.status.warning} />
          </Card>
          <Card style={{ borderRadius: nswTokens.borders.radius, display: 'flex', flexDirection: 'column' }} styles={{ body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' } }}>
            <Text style={{ fontSize: nswTokens.typography.size.md, fontWeight: nswTokens.typography.weight.semibold, color: nswTokens.grey['01'], display: 'block', marginBottom: 'auto', paddingBottom: nswTokens.spacing.sm }}>Awaiting Export</Text>
            <StatRow label="Count" value={allFlat.filter(f => f.status === 'Imported').reduce((s, f) => s + f.count, 0).toLocaleString()} />
            <StatRow label="Amount" value={fmtVal(importedValue)} />
          </Card>
      </div>

      <Card style={{ borderRadius: nswTokens.borders.radius }}
        variant="borderless"
        title="Daily imports"
        styles={{ header: { borderBottom: 'none', paddingBottom: 0 } }}
      >
            <Table
              dataSource={sourceFiles}
              columns={sourceColumns}
              pagination={false}
              rowKey="key"
              defaultExpandAllRows
              summary={() => (
                <Table.Summary fixed>
                  <Table.Summary.Row>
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
