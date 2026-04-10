import { Row, Col, Card, Badge, Table, Typography } from 'antd';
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

type FileRow = { key: string; fileType: string; count: number; amount: string };
type ExportRow = { key: string; destination: string; count: number; amount: string };
type ErrorRow = { key: string; errorType: string; count: number; amount: string };

const unprocessedFiles: FileRow[] = [
  { key: '1', fileType: 'Service NSW', count: 10, amount: '$1,578,392.00' },
  { key: '2', fileType: 'Australia Post', count: 4999, amount: '$2,689,467.12' },
];
const processedFiles: FileRow[] = [
  { key: '1', fileType: 'Direct Credit', count: 631, amount: '$54,333.34' },
  { key: '2', fileType: 'BPAY - Returns', count: 0, amount: '$12,456.78' },
  { key: '3', fileType: 'BPAY - Invoices', count: 342, amount: '$9,876.54' },
  { key: '4', fileType: 'Direct Debit', count: 1234, amount: '$7,654.32' },
  { key: '5', fileType: 'Web Credit Card - Returns', count: 4567, amount: '$8,392,234.92' },
  { key: '6', fileType: 'Web Credit Card - Invoices', count: 987, amount: '$9,283,475.83' },
];
const unallocated: ErrorRow[] = [
  { key: '1', errorType: 'Carried Over Errors', count: 1567, amount: '$6,023,819.56' },
  { key: '2', errorType: 'Errors Today', count: 2890, amount: '$7,134,920.67' },
];
const completedExports: ExportRow[] = [
  { key: '1', destination: 'RECOUPS Client', count: 1323, amount: '$2,356,789.01' },
  { key: '2', destination: 'RECOUPS Suspense', count: 1890, amount: '$3,467,890.12' },
];
const awaitingExport: ExportRow[] = [
  { key: '1', destination: 'RECOUPS Client', count: 631, amount: '$54,333.34' },
  { key: '2', destination: 'RECOUPS Unclassified', count: 342, amount: '$9,876.54' },
  { key: '3', destination: 'Transfers', count: 1234, amount: '$7,654.32' },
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
  { title: 'File type', dataIndex: 'fileType', width: '50%' },
  { title: 'Count', dataIndex: 'count', align: 'right' as const, width: '25%' },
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

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={8}><SummaryStatCard title="Files" rows={[{ label: 'Processed', value: 16 }, { label: 'Exported', value: 14 }, { label: 'Unprocessed', value: 2, badge: true }]} /></Col>
        <Col xs={24} lg={8}><SummaryStatCard title="Transactions" rows={[{ label: 'Processed', value: '125,543' }, { label: 'Exported', value: '125,000' }, { label: 'Errors', value: 99, badge: true }, { label: 'Unprocessed', value: '175,000' }]} /></Col>
        <Col xs={24} lg={8}><SummaryStatCard title="Totals" rows={[{ label: 'Processed', value: '$303,790,454.15' }, { label: 'Exported', value: '$303,090,454.15' }, { label: 'Errors', value: '$700,000.00', color: nswTokens.status.error }, { label: 'Diff', value: '$0.00', color: '#008A07' }]} /></Col>
      </Row>

      <Card style={{ borderRadius: 4 }}>
        <DetailCard title="Unprocessed files" columns={fileCols} dataSource={unprocessedFiles} totalRow={{ fileType: 'Total', count: '5,009', amount: '$4,267,859.12' }} />
        <DetailCard title="Processed files" columns={fileCols} dataSource={processedFiles} totalRow={{ fileType: 'Total', count: '7,761', amount: '$17,760,031.73' }} />
        <DetailCard title="Unallocated transactions" columns={errCols} dataSource={unallocated} totalRow={{ errorType: 'Total', count: '4,457', amount: '$13,158,740.23' }} />
        <DetailCard title="Completed exports" columns={expCols} dataSource={completedExports} totalRow={{ destination: 'Total', count: '3,213', amount: '$5,824,679.13' }} />
        <DetailCard title="Awaiting export" columns={expCols} dataSource={awaitingExport} totalRow={{ destination: 'Total', count: '2,207', amount: '$71,864.20' }} isLast />
      </Card>
      </div>
    </>
  );
}
