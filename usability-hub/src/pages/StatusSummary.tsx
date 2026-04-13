import { Row, Col, Card, Badge, Table, Typography, Alert } from 'antd';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { nswTokens } from '../theme';

const { Text } = Typography;

function StatRow({ label, value, badge, color }: { label: string; value: string | number; badge?: boolean; color?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
      <Text style={{ fontSize: 14 }}>{label}</Text>
      {badge ? <Badge count={value} style={{ backgroundColor: nswTokens.status.error }} /> : <Text style={{ fontSize: 14, ...(color ? { color } : {}) }}>{value}</Text>}
    </div>
  );
}

function SummaryStatCard({ title, rows }: { title: string; rows: { label: string; value: string | number; badge?: boolean; color?: string }[] }) {
  return (
    <Card style={{ borderRadius: 4, height: '100%', display: 'flex', flexDirection: 'column' }} styles={{ body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' } }}>
      <Text strong style={{ fontSize: 16, display: 'block', marginBottom: 'auto', paddingBottom: 16 }}>{title}</Text>
      {rows.map((r) => <StatRow key={r.label} {...r} />)}
    </Card>
  );
}

type FileRow = { key: string; fileType: string; count: number; amount: string; timestamp?: string; isNew?: boolean };
type ExportRow = { key: string; destination: string; count: number; amount: string };
type ErrorRow = { key: string; errorType: string; count: number; amount: string };

const unprocessedFiles: FileRow[] = [
  { key: '1', fileType: 'BPAY - Invoices', count: 450, amount: '$4,312,890.45', timestamp: '20MAR25 0645 AEST', isNew: true },
];
const processedFiles: FileRow[] = [
  { key: '1', fileType: 'Direct Credit', count: 789, amount: '$12,450,230.10', timestamp: '20MAR25 0645 AEST' },
  { key: '2', fileType: 'Direct Credit', count: 631, amount: '$10,234,100.00', timestamp: '20MAR25 0645 AEST' },
  { key: '3', fileType: 'Australia Post AP Invoices', count: 4426, amount: '$1,077,623.30', timestamp: '20MAR25 0645 AEST' },
  { key: '4', fileType: 'Australia Post AP Invoices', count: 3998, amount: '$1,346,445.51', timestamp: '20MAR25 0645 AEST' },
  { key: '5', fileType: 'BPAY - Returns', count: 2, amount: '$892,371.29', timestamp: '20MAR25 0645 AEST' },
  { key: '6', fileType: 'BPAY - Invoices', count: 1846, amount: '$8,561,694.06', timestamp: '20MAR25 0645 AEST' },
  { key: '7', fileType: 'Direct Debit', count: 1234, amount: '$3,171,037.52', timestamp: '20MAR25 0645 AEST' },
  { key: '8', fileType: 'Web Credit Card - Invoices', count: 54, amount: '$2,076,689.83', timestamp: '20MAR25 0645 AEST' },
  { key: '9', fileType: 'Web Credit Card - Returns', count: 12, amount: '$45,230.10', timestamp: '20MAR25 0645 AEST' },
  { key: '10', fileType: 'IVR Credit Card - Invoices', count: 38, amount: '$218,899.00', timestamp: '20MAR25 0645 AEST' },
  { key: '11', fileType: 'Service NSW Invoices', count: 156, amount: '$37,358.35', timestamp: '20MAR25 0645 AEST' },
  { key: '12', fileType: 'Web Credit Card - Invoices', count: 48, amount: '$1,534,210.45', timestamp: '20MAR25 0645 AEST' },
  { key: '13', fileType: 'Service NSW Invoices', count: 323, amount: '$48,016.85', timestamp: '20MAR25 0645 AEST' },
  { key: '14', fileType: 'BPAY - Invoices', count: 1000, amount: '$3,306,219.14', timestamp: '20MAR25 0645 AEST' },
];
const unallocated: ErrorRow[] = [
  { key: '1', errorType: 'Carried Over Errors', count: 0, amount: '$0.00' },
  { key: '2', errorType: 'Errors Today', count: 157, amount: '$3,116,000.00' },
];
const completedExports: ExportRow[] = [
  { key: '1', destination: 'RECOUPS Client', count: 7200, amount: '$38,456,789.12' },
  { key: '2', destination: 'RECOUPS Suspense', count: 1200, amount: '$3,427,336.38' },
];
const awaitingExport: ExportRow[] = [
  { key: '1', destination: 'RECOUPS Client', count: 450, amount: '$4,312,890.45' },
];

function DetailCard({ title, columns, dataSource, totalRow, isLast }: { title: string; columns: any[]; dataSource: any[]; totalRow: Record<string, string>; isLast?: boolean }) {
  return (
    <div style={{ marginBottom: isLast ? 0 : 32 }}>
      <Text strong style={{ fontSize: 14, display: 'block', marginBottom: 8, color: '#22272B' }}>{title}</Text>
      <Table bordered dataSource={dataSource} columns={columns} pagination={false} size="small" rowKey="key"
        summary={() => (
          <Table.Summary fixed><Table.Summary.Row style={{ background: '#F2F2F2' }}>
            {columns.map((c: any, i: number) => (
              <Table.Summary.Cell key={c.dataIndex} index={i} align={c.align}><Text strong>{totalRow[c.dataIndex] || ''}</Text></Table.Summary.Cell>
            ))}
          </Table.Summary.Row></Table.Summary>
        )} />
    </div>
  );
}

const fileCols = [
  { title: 'File type', dataIndex: 'fileType', width: '35%',
    render: (v: string, r: FileRow) => r.isNew ? <span style={{ display: 'inline-flex', alignItems: 'center' }}><Badge count="New" style={{ backgroundColor: nswTokens.status.success, fontSize: 11, marginRight: 12 }} />{v}</span> : v },
  { title: 'Date received', dataIndex: 'timestamp', width: '20%' },
  { title: 'Count', dataIndex: 'count', align: 'right' as const, width: '20%' },
  { title: 'Amount', dataIndex: 'amount', align: 'right' as const, width: '25%' },
];
const errCols = [
  { title: 'Error Type', dataIndex: 'errorType', width: '50%' },
  { title: 'Count', dataIndex: 'count', align: 'right' as const, width: '25%' },
  { title: 'Amount', dataIndex: 'amount', align: 'right' as const, width: '25%' },
];
const expCols = [
  { title: 'Destination', dataIndex: 'destination', width: '50%' },
  { title: 'Count', dataIndex: 'count', align: 'right' as const, width: '25%' },
  { title: 'Amount', dataIndex: 'amount', align: 'right' as const, width: '25%' },
];

export default function StatusSummary() {
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(() => sessionStorage.getItem('pi_test') === '1');

  useEffect(() => {
    const handler = () => setShowAlert(sessionStorage.getItem('pi_test') === '1');
    window.addEventListener('pi_test_toggle', handler);
    return () => window.removeEventListener('pi_test_toggle', handler);
  }, []);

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
        type="error"
        showIcon
        closable
        style={{ marginBottom: 24, borderRadius: 4 }}
        message="File processing error"
        description={<div>BPAY_INV_20250320_064300.txt failed import — ERROR 5001: Line length &gt; 200 at line 1,847. 495 records rejected.<br /><a onClick={() => navigate('/operations/file-management')} style={{ color: nswTokens.brand.dark, textDecoration: 'underline', cursor: 'pointer', marginTop: 4, display: 'inline-block' }}>View in File Management</a></div>}
      />}

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={8}><SummaryStatCard title="Files" rows={[{ label: 'Processed', value: 15 }, { label: 'Exported', value: 14 }, { label: 'Unprocessed', value: 1, badge: true }]} /></Col>
        <Col xs={24} lg={8}><SummaryStatCard title="Transactions" rows={[{ label: 'Processed', value: '8,557' }, { label: 'Exported', value: '8,400' }, { label: 'Errors', value: '157', color: nswTokens.status.error }, { label: 'Unprocessed', value: '450' }]} /></Col>
        <Col xs={24} lg={8}><SummaryStatCard title="Totals" rows={[{ label: 'Processed', value: '$45,000,125.50' }, { label: 'Exported', value: '$41,884,125.50' }, { label: 'Errors', value: '$3,116,000.00', color: nswTokens.status.error }, { label: 'Diff', value: '$3,116,000.00', color: nswTokens.status.error }]} /></Col>
      </Row>

      <Card style={{ borderRadius: 4 }}>
        <DetailCard title="Unprocessed files" columns={fileCols} dataSource={unprocessedFiles} totalRow={{ fileType: 'Total', count: '450', amount: '$4,312,890.45' }} />
        <DetailCard title="Processed files" columns={fileCols} dataSource={processedFiles} totalRow={{ fileType: 'Total', count: '8,557', amount: '$45,000,125.50' }} />
        <DetailCard title="Unallocated transactions" columns={errCols} dataSource={unallocated} totalRow={{ errorType: 'Total', count: '157', amount: '$3,116,000.00' }} />
        <DetailCard title="Completed exports" columns={expCols} dataSource={completedExports} totalRow={{ destination: 'Total', count: '8,400', amount: '$41,884,125.50' }} />
        <DetailCard title="Awaiting export" columns={expCols} dataSource={awaitingExport} totalRow={{ destination: 'Total', count: '450', amount: '$4,312,890.45' }} isLast />
      </Card>
      </div>
    </>
  );
}
