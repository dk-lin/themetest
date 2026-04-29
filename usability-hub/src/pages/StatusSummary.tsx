import { Row, Col, Card, Badge, Table, Typography, Alert, Button, Tag, message } from 'antd';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CopyOutlined, CheckOutlined, CloseOutlined } from '@ant-design/icons';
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

function SummaryStatCard({ title, rows }: { title: string; rows: { label: string; value: string | number; badge?: boolean; color?: string }[] }) {
  return (
    <Card hoverable style={{ borderRadius: 4, height: '100%', display: 'flex', flexDirection: 'column' }} styles={{ body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' } }}>
      <Text strong style={{ fontSize: 16, display: 'block', marginBottom: 'auto', paddingBottom: 16 }}>{title}</Text>
      {rows.map((r) => <StatRow key={r.label} {...r} />)}
    </Card>
  );
}

function ActionItemRow({ label, done }: { label: string; done: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
      <Text style={{ fontSize: 14 }}>{label}</Text>
      <span style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: 22, height: 22, borderRadius: '50%',
        backgroundColor: done ? nswTokens.status.successBg : nswTokens.status.errorBg,
      }}>
        {done
          ? <CheckOutlined style={{ fontSize: 12, color: nswTokens.status.success }} />
          : <CloseOutlined style={{ fontSize: 12, color: nswTokens.status.error }} />}
      </span>
    </div>
  );
}

/* ── Status pill config ── */
const statusPillStyle: Record<string, { color: string; bg: string }> = {
  IMPORTED: { color: nswTokens.grey['01'], bg: nswTokens.grey['04'] },
  EXPORTED: { color: nswTokens.status.success, bg: nswTokens.status.successBg },
  ERROR: { color: nswTokens.status.error, bg: nswTokens.status.errorBg },
  'NOT RECEIVED': { color: nswTokens.status.warning, bg: nswTokens.status.warningBg },
};

function FileStatusPill({ status }: { status: string }) {
  const s = statusPillStyle[status] || statusPillStyle.IMPORTED;
  return <Tag style={{ color: s.color, backgroundColor: s.bg, border: 'none', borderRadius: 4, padding: '2px 8px', fontWeight: 600, fontSize: 11, margin: 0 }}>{status}</Tag>;
}

/* ── Files received data — single file per channel (no duplicates) ── */
type ReceivedFile = { key: string; fileType: string; fileName: string; status: 'IMPORTED' | 'EXPORTED' | 'ERROR' | 'NOT RECEIVED'; dateReceived: string; count: number; amount: string; isNew?: boolean; children?: ReceivedFile[] };

const baseFiles: ReceivedFile[] = [
  { key: '1', fileType: 'Direct Credit', fileName: 'WESTPAC_DC_20250320.csv', status: 'IMPORTED', dateReceived: '20MAR25 0645 AEST', count: 789, amount: '$12,450,230.10' },
  { key: '2', fileType: 'Australia Post', fileName: 'AUSPOST_AP_INV_20250320.dat', status: 'IMPORTED', dateReceived: '20MAR25 0645 AEST', count: 4426, amount: '$1,077,623.30' },
  { key: '3', fileType: 'BPAY - Returns', fileName: 'BPAY_RET_20250320_064215.txt', status: 'IMPORTED', dateReceived: '20MAR25 0645 AEST', count: 2, amount: '$892,371.29' },
  { key: '4', fileType: 'BPAY - Invoices', fileName: 'BPAY_INV_20250320_064300.txt', status: 'IMPORTED', dateReceived: '20MAR25 0645 AEST', count: 1846, amount: '$8,561,694.06' },
  { key: '5', fileType: 'Direct Debit', fileName: 'DD_20250320.csv', status: 'IMPORTED', dateReceived: '20MAR25 0645 AEST', count: 1234, amount: '$3,171,037.52' },
  { key: '6', fileType: 'Web Credit Card', fileName: 'WESTPAC_WCC_INV_20250320.csv', status: 'IMPORTED', dateReceived: '20MAR25 0645 AEST', count: 54, amount: '$2,076,689.83' },
  { key: '7', fileType: 'IVR Credit Card', fileName: 'WESTPAC_IVR_INV_20250320.csv', status: 'IMPORTED', dateReceived: '20MAR25 0645 AEST', count: 38, amount: '$218,899.00' },
  { key: '8', fileType: 'Service NSW', fileName: 'SNSW_INV_20250320.csv', status: 'IMPORTED', dateReceived: '20MAR25 0645 AEST', count: 156, amount: '$37,358.35' },
];

export default function StatusSummary({ defaultAlert }: { defaultAlert?: boolean } = {}) {
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(() => {
    const s = sessionStorage.getItem('pi_scenario') || 'happy';
    return defaultAlert || s === 'file-error';
  });
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
  const [scenario, setScenario] = useState(() => sessionStorage.getItem('pi_scenario') || 'happy');

  useEffect(() => {
    const handler = () => setShowAlert(sessionStorage.getItem('pi_scenario') === 'file-error');
    const scenarioHandler = () => {
      const s = sessionStorage.getItem('pi_scenario') || 'happy';
      setScenario(s);
      setShowAlert(s === 'file-error');
    };
    window.addEventListener('pi_test_toggle', handler);
    window.addEventListener('pi_scenario_change', scenarioHandler);
    return () => { window.removeEventListener('pi_test_toggle', handler); window.removeEventListener('pi_scenario_change', scenarioHandler); };
  }, []);

  // Derive files based on scenario
  const filesReceived: ReceivedFile[] = baseFiles.map(f => {
    if (f.fileType === 'BPAY - Invoices') {
      if (scenario === 'file-error') return { ...f, status: 'ERROR' as const };
      if (scenario === 'file-missing') return { ...f, status: 'NOT RECEIVED' as const, count: 0, amount: '$0.00', fileName: '—' };
      if (scenario === 'late-file') return { ...f, isNew: true };
    }
    // Late file scenario: other files are exported, BPAY stays imported with New badge
    if (scenario === 'late-file' && f.fileType !== 'BPAY - Invoices') return { ...f, status: 'EXPORTED' as const };
    if (f.fileType === 'Service NSW' && scenario === 'late-files') {
      return {
        ...f, isNew: true, count: 479, amount: '$85,375.20', fileName: '',
        children: [
          { key: '8-1', fileType: 'Service NSW', fileName: 'SNSW_INV_20250320.csv', status: 'IMPORTED' as const, dateReceived: '20MAR25 0645 AEST', count: 156, amount: '$37,358.35' },
          { key: '8-2', fileType: 'Service NSW', fileName: 'SNSW_INV_20250319.csv', status: 'IMPORTED' as const, dateReceived: '20MAR25 0930 AEST', count: 189, amount: '$28,456.10', isNew: true },
          { key: '8-3', fileType: 'Service NSW', fileName: 'SNSW_INV_20250318.csv', status: 'IMPORTED' as const, dateReceived: '20MAR25 0930 AEST', count: 134, amount: '$19,560.75', isNew: true },
        ],
      };
    }
    // Exported scenario — all files show EXPORTED
    if (scenario === 'exported') return { ...f, status: 'EXPORTED' as const };
    return f;
  });

  // Flatten all files (including children) for accurate counts
  const allFiles = filesReceived.flatMap(f => f.children ? f.children : [f]);
  const receivedCount = allFiles.filter(f => f.status !== 'NOT RECEIVED').length;
  const fileCount = receivedCount;
  const importedCount = allFiles.filter(f => f.status === 'IMPORTED').length;
  const exportedFileCount = allFiles.filter(f => f.status === 'EXPORTED').length;
  const unprocessedCount = importedCount; // imported but not yet exported
  const errorCount = allFiles.filter(f => f.status === 'ERROR').length;
  const missingCount = allFiles.filter(f => f.status === 'NOT RECEIVED').length;

  // Totals — imported value is sum of all IMPORTED files
  const importedValue = allFiles.filter(f => f.status === 'IMPORTED').reduce((s, f) => s + parseFloat(f.amount.replace(/[$,]/g, '')), 0);
  const fmtVal = (v: number) => '$' + v.toLocaleString('en-AU', { minimumFractionDigits: 2 });

  // Errors and export values depend on scenario
  const isExported = scenario === 'exported';
  const carriedOverErrors = isExported ? 0 : 157;
  const errorsTodayCount = isExported ? 200 : 0;
  const totalErrors = carriedOverErrors + errorsTodayCount;
  const errorsValue = isExported ? '$254,444.35' : '$3,116,000.00';
  const exportedValue = isExported ? fmtVal(importedValue - 254444.35) : '$0.00';
  const exportedTxnCount = isExported ? allFiles.reduce((s, f) => s + f.count, 0) - 200 : 0;

  const filesCols = [
    { title: 'Source', dataIndex: 'fileType', width: '25%',
      render: (v: string, r: ReceivedFile) => r.isNew
        ? <span style={{ display: 'inline-flex', alignItems: 'center' }}><Badge count="New" style={{ backgroundColor: nswTokens.status.success, fontSize: 11, marginRight: 8 }} />{v}</span>
        : v },
    { title: 'Status', dataIndex: 'status', width: '15%',
      render: (v: string) => v === 'ERROR'
        ? <span style={{ cursor: 'pointer' }} onClick={() => navigate('/operations/file-management')}><FileStatusPill status={v} /></span>
        : <FileStatusPill status={v} /> },
    { title: 'Date received', dataIndex: 'dateReceived', width: '15%' },
    { title: 'Count', dataIndex: 'count', align: 'right' as const, width: '8%' },
    { title: 'Amount', dataIndex: 'amount', align: 'right' as const, width: '22%' },
    { title: '', width: 60, align: 'center' as const,
      render: (_: any, r: ReceivedFile) => <Button type="text" size="small" icon={<CopyOutlined style={{ color: nswTokens.grey['02'] }} />}
        onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText(r.amount); message.success('Amount copied'); }} /> },
  ];

  return (
    <>
      <style>{`
        .files-table .ant-table-selection-column { padding: 8px !important; max-width: 40px !important; min-width: 40px !important; width: 40px !important; }
        .files-table td.ant-table-cell.ant-table-selection-column,
        .files-table th.ant-table-cell.ant-table-selection-column { padding: 8px !important; max-width: 40px !important; min-width: 40px !important; width: 40px !important; }
        .files-table .ant-table-row-selected > td { background: #CBEDFD !important; }
        .files-table .ant-table-row-selected:hover > td { background: #b8e4fc !important; }
      `}</style>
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

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={8}>
          <div onClick={() => navigate('/operations/file-management')} style={{ cursor: 'pointer' }}>
            <SummaryStatCard title="Files" rows={[
              { label: 'Received', value: fileCount },
              { label: 'Imported', value: importedCount + exportedFileCount },
              { label: 'Exported', value: exportedFileCount },
              { label: 'Errors', value: errorCount, color: errorCount > 0 ? nswTokens.status.error : undefined },
            ]} />
          </div>
        </Col>
        <Col xs={24} lg={8}>
          <div onClick={() => navigate('/reports/transactions')} style={{ cursor: 'pointer' }}>
            <SummaryStatCard title="Transactions" rows={[
          { label: 'Imported', value: allFiles.filter(f => f.status === 'IMPORTED' || f.status === 'EXPORTED').reduce((s, f) => s + f.count, 0).toLocaleString() },
          { label: 'Exported', value: exportedTxnCount.toLocaleString() },
          { label: 'Errors', value: String(totalErrors), color: totalErrors > 0 ? nswTokens.status.error : undefined },
          { label: 'Bank DR', value: '12', color: nswTokens.status.warning },
        ]} />
          </div>
        </Col>
        <Col xs={24} lg={8}>
          <div onClick={() => navigate('/reconciliation/import')} style={{ cursor: 'pointer' }}>
            <SummaryStatCard title="Totals" rows={[
          { label: 'Imported', value: fmtVal(importedValue) },
          { label: 'Exported', value: exportedValue },
          { label: 'Errors', value: errorsValue, color: nswTokens.status.error },
          { label: 'Bank DR', value: '-$45,230.10', color: nswTokens.status.warning },
        ]} />
          </div>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={8}>
          <Card style={{ borderRadius: 4, height: '100%' }}>
            <Text strong style={{ fontSize: 16, display: 'block', marginBottom: 16 }}>Error Resolution</Text>
            <StatRow label="New errors" value={errorsTodayCount} color={errorsTodayCount > 0 ? nswTokens.status.error : undefined} />
            <StatRow label="Existing errors" value={carriedOverErrors} color={carriedOverErrors > 0 ? nswTokens.status.error : undefined} />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card style={{ borderRadius: 4, height: '100%' }}>
            <Text strong style={{ fontSize: 16, display: 'block', marginBottom: 16 }}>Action Items</Text>
            <ActionItemRow label="Import" done={importedCount + exportedFileCount > 0} />
            <ActionItemRow label="Reconciliation" done={false} />
            <ActionItemRow label="Primary export" done={isExported} />
            <ActionItemRow label="Secondary export" done={false} />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card style={{ borderRadius: 4, height: '100%' }}>
            <Text strong style={{ fontSize: 16, display: 'block', marginBottom: 16 }}>Misc</Text>
          </Card>
        </Col>
      </Row>

      <Card style={{ borderRadius: 4 }}
        variant="borderless"
        styles={{ header: { borderBottom: 'none', paddingBottom: 0, paddingTop: 24 } }}
        title={<div><Text strong style={{ fontSize: 14 }}>Files received</Text><br /><Text type="secondary" style={{ fontSize: 13, fontWeight: 'normal' }}>Payment files received are displayed below. Multiple files are shown as a total.</Text></div>}
      >
        <Table
          className="files-table"
          bordered
          dataSource={[...filesReceived].sort((a, b) => {
            const priority = (f: ReceivedFile) => f.isNew ? 0 : f.status === 'ERROR' ? 1 : f.status === 'NOT RECEIVED' ? 2 : 3;
            return priority(a) - priority(b);
          })}
          pagination={false}
          size="small"
          rowKey="key"
          columns={filesCols}
          summary={() => {
            const totalCount = filesReceived.reduce((s, f) => s + f.count, 0);
            const totalAmount = filesReceived.reduce((s, f) => s + parseFloat(f.amount.replace(/[$,]/g, '')), 0);
            return (
              <Table.Summary fixed>
                <Table.Summary.Row style={{ background: '#F2F2F2' }}>
                  <Table.Summary.Cell index={0} colSpan={3}><Text strong>Total</Text></Table.Summary.Cell>
                  <Table.Summary.Cell index={3} align="right"><Text strong>{totalCount.toLocaleString()}</Text></Table.Summary.Cell>
                  <Table.Summary.Cell index={4} align="right"><Text strong>{'$' + totalAmount.toLocaleString('en-AU', { minimumFractionDigits: 2 })}</Text></Table.Summary.Cell>
                  <Table.Summary.Cell index={5} />
                </Table.Summary.Row>
              </Table.Summary>
            );
          }}
        />
      </Card>

      <Card style={{ borderRadius: 4, marginTop: 24 }}>
        <div style={{ marginBottom: 32 }}>
          <Text strong style={{ fontSize: 14, display: 'block', marginBottom: 8, color: '#22272B' }}>Unallocated transactions</Text>
          <Table bordered dataSource={[
            { key: '1', errorType: 'Carried Over Errors', count: carriedOverErrors, amount: errorsValue },
            { key: '2', errorType: 'Errors Today', count: errorsTodayCount, amount: '$0.00' },
          ]} pagination={false} size="small" rowKey="key"
            columns={[
              { title: 'Error type', dataIndex: 'errorType' },
              { title: 'Count', dataIndex: 'count', align: 'right' as const },
              { title: 'Amount', dataIndex: 'amount', align: 'right' as const },
            ]}
            summary={() => (
              <Table.Summary fixed><Table.Summary.Row style={{ background: '#F2F2F2' }}>
                <Table.Summary.Cell index={0}><Text strong>Total</Text></Table.Summary.Cell>
                <Table.Summary.Cell index={1} align="right"><Text strong>157</Text></Table.Summary.Cell>
                <Table.Summary.Cell index={2} align="right"><Text strong>$3,116,000.00</Text></Table.Summary.Cell>
              </Table.Summary.Row></Table.Summary>
            )}
          />
        </div>
        <div style={{ marginBottom: 32 }}>
          <Text strong style={{ fontSize: 14, display: 'block', marginBottom: 8, color: '#22272B' }}>Completed exports</Text>
          <Table bordered dataSource={[
            { key: '1', destination: 'RECOUPS Client', count: 7200, amount: '$38,456,789.12' },
            { key: '2', destination: 'RECOUPS Suspense', count: 1200, amount: '$3,427,336.38' },
          ]} pagination={false} size="small" rowKey="key"
            columns={[
              { title: 'Destination', dataIndex: 'destination' },
              { title: 'Count', dataIndex: 'count', align: 'right' as const },
              { title: 'Amount', dataIndex: 'amount', align: 'right' as const },
            ]}
            summary={() => (
              <Table.Summary fixed><Table.Summary.Row style={{ background: '#F2F2F2' }}>
                <Table.Summary.Cell index={0}><Text strong>Total</Text></Table.Summary.Cell>
                <Table.Summary.Cell index={1} align="right"><Text strong>8,400</Text></Table.Summary.Cell>
                <Table.Summary.Cell index={2} align="right"><Text strong>$41,884,125.50</Text></Table.Summary.Cell>
              </Table.Summary.Row></Table.Summary>
            )}
          />
        </div>
        <div>
          <Text strong style={{ fontSize: 14, display: 'block', marginBottom: 8, color: '#22272B' }}>Awaiting export</Text>
          <Table bordered dataSource={[
            { key: '1', destination: 'RECOUPS Client', count: 450, amount: '$4,312,890.45' },
          ]} pagination={false} size="small" rowKey="key"
            columns={[
              { title: 'Destination', dataIndex: 'destination' },
              { title: 'Count', dataIndex: 'count', align: 'right' as const },
              { title: 'Amount', dataIndex: 'amount', align: 'right' as const },
            ]}
            summary={() => (
              <Table.Summary fixed><Table.Summary.Row style={{ background: '#F2F2F2' }}>
                <Table.Summary.Cell index={0}><Text strong>Total</Text></Table.Summary.Cell>
                <Table.Summary.Cell index={1} align="right"><Text strong>450</Text></Table.Summary.Cell>
                <Table.Summary.Cell index={2} align="right"><Text strong>$4,312,890.45</Text></Table.Summary.Cell>
              </Table.Summary.Row></Table.Summary>
            )}
          />
        </div>
      </Card>
      </div>
    </>
  );
}
