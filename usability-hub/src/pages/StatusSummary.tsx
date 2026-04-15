import { Row, Col, Card, Badge, Table, Typography, Alert, Button, Tag } from 'antd';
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

/* ── Status pill config ── */
const statusTagColor: Record<string, string> = {
  IMPORTED: 'default',
  EXPORTED: 'default',
  ERROR: 'error',
};

function FileStatusPill({ status }: { status: string }) {
  return <Tag color={statusTagColor[status] || 'default'} style={{ margin: 0, fontWeight: 600, fontSize: 11, textTransform: 'uppercase' as const }}>{status}</Tag>;
}

/* ── Files received data ── */
type ReceivedFile = { key: string; fileType: string; fileName: string; status: 'IMPORTED' | 'EXPORTED' | 'ERROR'; dateReceived: string; count: number; amount: string; isNew?: boolean };

const filesReceivedDefault: ReceivedFile[] = [
  { key: '0', fileType: 'BPAY - Invoices', fileName: 'BPAY_INV_20250320_064300.txt', status: 'ERROR', dateReceived: '20MAR25 0645 AEST', count: 450, amount: '$4,312,890.45', isNew: true },
  { key: '1', fileType: 'Direct Credit', fileName: 'WESTPAC_DC_20250320.csv', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 789, amount: '$12,450,230.10' },
  { key: '2', fileType: 'Direct Credit', fileName: 'WESTPAC_DC_20250319.csv', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 631, amount: '$10,234,100.00' },
  { key: '3', fileType: 'Australia Post', fileName: 'AUSPOST_AP_INV_20250320.dat', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 4426, amount: '$1,077,623.30' },
  { key: '4', fileType: 'Australia Post', fileName: 'AUSPOST_AP_INV_20250319.dat', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 3998, amount: '$1,346,445.51' },
  { key: '5', fileType: 'BPAY - Returns', fileName: 'BPAY_RET_20250320_064215.txt', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 2, amount: '$892,371.29' },
  { key: '6', fileType: 'BPAY - Invoices', fileName: 'BPAY_INV_20250320_064300.txt', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 1846, amount: '$8,561,694.06' },
  { key: '7', fileType: 'Direct Debit', fileName: 'DD_20250320.csv', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 1234, amount: '$3,171,037.52' },
  { key: '8', fileType: 'Web Credit Card', fileName: 'WESTPAC_WCC_INV_20250320.csv', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 54, amount: '$2,076,689.83' },
  { key: '9', fileType: 'Web Credit Card', fileName: 'WESTPAC_WCC_RET_20250320.csv', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 12, amount: '$45,230.10' },
  { key: '10', fileType: 'IVR Credit Card', fileName: 'WESTPAC_IVR_INV_20250320.csv', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 38, amount: '$218,899.00' },
  { key: '11', fileType: 'Service NSW', fileName: 'SNSW_INV_20250320.csv', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 156, amount: '$37,358.35' },
  { key: '12', fileType: 'Web Credit Card', fileName: 'WESTPAC_WCC_INV_20250319.csv', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 48, amount: '$1,534,210.45' },
  { key: '13', fileType: 'Service NSW', fileName: 'SNSW_INV_20250319.csv', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 323, amount: '$48,016.85' },
  { key: '14', fileType: 'BPAY - Invoices', fileName: 'BPAY_INV_20250319_064500.txt', status: 'EXPORTED', dateReceived: '20MAR25 0645 AEST', count: 1000, amount: '$3,306,219.14' },
];

export default function StatusSummary({ defaultAlert }: { defaultAlert?: boolean } = {}) {
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(() => {
    const hash = window.location.hash;
    const qIdx = hash.indexOf('?');
    if (qIdx >= 0 && new URLSearchParams(hash.substring(qIdx)).get('state') === 'alert') return true;
    return defaultAlert || sessionStorage.getItem('pi_test') === '1';
  });
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
  const [morningMode, setMorningMode] = useState(() => sessionStorage.getItem('pi_morning') === '1');

  useEffect(() => {
    const handler = () => setShowAlert(sessionStorage.getItem('pi_test') === '1');
    const morningHandler = () => setMorningMode(sessionStorage.getItem('pi_morning') === '1');
    window.addEventListener('pi_test_toggle', handler);
    window.addEventListener('pi_morning_toggle', morningHandler);
    return () => { window.removeEventListener('pi_test_toggle', handler); window.removeEventListener('pi_morning_toggle', morningHandler); };
  }, []);

  // Morning mode: all files are IMPORTED (happy path, no errors).
  const filesReceived = filesReceivedDefault.map(f => ({
    ...f,
    status: morningMode ? 'IMPORTED' as ReceivedFile['status'] : f.status,
    isNew: morningMode ? false : f.isNew,
  }));

  const filesCols = [
    { title: 'File type', dataIndex: 'fileType', width: '15%',
      render: (v: string, r: ReceivedFile) => r.isNew
        ? <span style={{ display: 'inline-flex', alignItems: 'center' }}><Badge count="New" style={{ backgroundColor: nswTokens.status.success, fontSize: 11, marginRight: 8 }} />{v}</span>
        : v },
    { title: 'File name', dataIndex: 'fileName', width: '30%', ellipsis: true },
    { title: 'Status', dataIndex: 'status', width: '10%',
      render: (v: string) => v === 'ERROR'
        ? <span style={{ cursor: 'pointer' }} onClick={() => navigate('/operations/file-management')}><FileStatusPill status={v} /></span>
        : <FileStatusPill status={v} /> },
    { title: 'Date received', dataIndex: 'dateReceived', width: '18%' },
    { title: 'Count', dataIndex: 'count', align: 'right' as const, width: '8%' },
    { title: 'Amount', dataIndex: 'amount', align: 'right' as const, width: '15%' },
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
        <Col xs={24} lg={8}><SummaryStatCard title="Files" rows={morningMode
          ? [{ label: 'Received', value: 15 }, { label: 'Imported', value: 15 }, { label: 'Awaiting export', value: 15, badge: true }]
          : [{ label: 'Received', value: 16 }, { label: 'Imported', value: 15 }, { label: 'Awaiting export', value: 1, badge: true }]
        } /></Col>
        <Col xs={24} lg={8}><SummaryStatCard title="Transactions" rows={morningMode
          ? [{ label: 'Imported', value: '8,557' }, { label: 'Exported', value: '0' }, { label: 'Errors', value: '0' }]
          : [{ label: 'Imported', value: '8,557' }, { label: 'Exported', value: '8,400' }, { label: 'Errors', value: '157', color: nswTokens.status.error }]
        } /></Col>
        <Col xs={24} lg={8}><SummaryStatCard title="Totals" rows={morningMode
          ? [{ label: 'Imported', value: '$45,000,125.50' }, { label: 'Exported', value: '$0.00' }, { label: 'Errors', value: '$0.00' }, { label: 'Diff', value: '$0.00', color: '#008A07' }]
          : [{ label: 'Imported', value: '$45,000,125.50' }, { label: 'Exported', value: '$41,884,125.50' }, { label: 'Errors', value: '$3,116,000.00', color: nswTokens.status.error }, { label: 'Diff', value: '$3,116,000.00', color: nswTokens.status.error }]
        } /></Col>
      </Row>

      <Card style={{ borderRadius: 4 }}
        variant="borderless"
        styles={{ header: { borderBottom: 'none', paddingBottom: 0, paddingTop: 24 } }}
        title={<div><Text strong style={{ fontSize: 14 }}>Files received</Text><br /><Text type="secondary" style={{ fontSize: 13, fontWeight: 'normal' }}>Select files below to export to line of business systems.</Text></div>}
        extra={<Button type="primary" disabled={selectedKeys.length === 0} onClick={() => setSelectedKeys([])}>
          {selectedKeys.length > 0 ? `Export ${selectedKeys.length} file${selectedKeys.length > 1 ? 's' : ''}` : 'Export files'}
        </Button>}
      >
        <Table
          className="files-table"
          bordered
          dataSource={filesReceived}
          pagination={false}
          size="small"
          rowKey="key"
          rowSelection={{
            selectedRowKeys: selectedKeys,
            onChange: setSelectedKeys,
            columnWidth: 40,
            getCheckboxProps: (record: ReceivedFile) => ({
              disabled: record.status === 'EXPORTED' || record.status === 'ERROR',
            }),
          }}
          columns={filesCols}
        />
      </Card>
      </div>
    </>
  );
}
