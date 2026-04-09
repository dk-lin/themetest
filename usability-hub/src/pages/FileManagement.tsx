import { useState } from 'react';
import { Typography, Table, Tag, Card, Button, Input, Space, Select, message } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, SyncOutlined, ClockCircleOutlined, ExportOutlined, ReloadOutlined } from '@ant-design/icons';

const { Text } = Typography;
const { Search } = Input;

type LogEntry = { key: string; timestamp: string; fileName: string; fileType: string; status: string; records: number; totalValue: number; size: string; message: string; errorLog?: string[] };

const logs: LogEntry[] = [
  { key: '1', timestamp: '20/03/2025 06:49:42', fileName: 'WESTPAC_DC_20250320.csv', fileType: 'Direct Credit', status: 'Imported', records: 789, totalValue: 33955479.52, size: '2.4 MB', message: 'Successfully imported 789 records' },
  { key: '2', timestamp: '20/03/2025 06:48:15', fileName: 'WESTPAC_WCC_INV_20250320.csv', fileType: 'Web Credit Card - Invoices', status: 'Imported', records: 54, totalValue: 2076689.83, size: '156 KB', message: 'Successfully imported 54 records' },
  { key: '3', timestamp: '20/03/2025 06:47:30', fileName: 'WESTPAC_WCC_RET_20250320.csv', fileType: 'Web Credit Card - Returns', status: 'Imported', records: 12, totalValue: 45230.10, size: '34 KB', message: 'Successfully imported 12 records' },
  { key: '4', timestamp: '20/03/2025 06:45:00', fileName: 'AUSPOST_AP_INV_20250320.dat', fileType: 'Australia Post AP Invoices', status: 'Imported', records: 4426, totalValue: 1077623.30, size: '12.8 MB', message: 'Successfully imported 4,426 records' },
  { key: '5', timestamp: '20/03/2025 06:44:12', fileName: 'SNSW_INV_20250320.csv', fileType: 'Service NSW Invoices', status: 'Error', records: 0, totalValue: 0, size: '8.1 MB', message: 'Parse error: unexpected delimiter at line 2341' },
  { key: '6', timestamp: '20/03/2025 06:43:00', fileName: 'BPAY_INV_20250320_064300.txt', fileType: 'BPAY - Invoices', status: 'Error', records: 0, totalValue: 0, size: '980 KB', message: 'ERROR 5001: Line length > 200 at line 1,847 (247 chars)',
    errorLog: [
      'ERROR 5001: Invalid line format — line 1,847 is 247 characters (expected 200)',
      'Raw line 1847: 50   456RETURN_NUM_6789     000002000000045623456789012345678901220240220JOHNSON & JOHNSON PACIFIC PTY LTD TRADING AS JOHNSON & JOHNSON MEDICAL DEVICES AUSTRALIA AND NEW ZEALAND...',
      'Field: Customer Reference (pos 55-74) overflow into Payment Method field — value exceeds 20-char fixed width',
      'Trailer record (99) count=002341 but only 1846 valid detail records parsed',
      'ERROR 5034: Payment count mismatch — trailer says 2,341 records, parsed 1,846 valid + 495 rejected',
      'Partial import: 1,846 of 2,341 records imported. 495 records skipped from line 1,847 onwards.',
      'Resolution: Contact BPAY (CSL) to truncate Customer Reference field to 20 chars max per CAF spec',
    ]},
  { key: '7', timestamp: '20/03/2025 06:42:15', fileName: 'BPAY_RET_20250320_064215.txt', fileType: 'BPAY - Returns', status: 'Imported', records: 0, totalValue: 0, size: '1 KB', message: 'Empty file - 0 records' },
  { key: '8', timestamp: '20/03/2025 06:40:00', fileName: 'DD_20250320.csv', fileType: 'Direct Debit', status: 'Processing', records: 1234, totalValue: 3171037.52, size: '3.6 MB', message: 'Processing 1,234 records...' },
  { key: '9', timestamp: '19/03/2025 18:30:00', fileName: 'EXPORT_RECOUPS_20250319.dat', fileType: 'Export - RECOUPS', status: 'Exported', records: 5200, totalValue: 120000000.00, size: '15.2 MB', message: 'Exported 5,200 records to RECOUPS Client' },
  { key: '10', timestamp: '19/03/2025 18:25:00', fileName: 'EXPORT_SUSPENSE_20250319.dat', fileType: 'Export - Suspense', status: 'Exported', records: 1890, totalValue: 30000000.00, size: '5.4 MB', message: 'Exported 1,890 records to RECOUPS Suspense' },
  { key: '11', timestamp: '19/03/2025 06:50:00', fileName: 'WESTPAC_DC_20250319.csv', fileType: 'Direct Credit', status: 'Imported', records: 631, totalValue: 12450000.00, size: '1.9 MB', message: 'Successfully imported 631 records' },
  { key: '12', timestamp: '19/03/2025 06:48:00', fileName: 'AUSPOST_AP_INV_20250319.dat', fileType: 'Australia Post AP Invoices', status: 'Imported', records: 3998, totalValue: 1346445.51, size: '11.5 MB', message: 'Successfully imported 3,998 records' },
];

const statusIcon: Record<string, any> = {
  Imported: <CheckCircleOutlined style={{ color: '#008A07' }} />,
  Exported: <CheckCircleOutlined style={{ color: '#2E5299' }} />,
  Error: <CloseCircleOutlined style={{ color: '#B81237' }} />,
  Processing: <SyncOutlined spin style={{ color: '#C95000' }} />,
  Pending: <ClockCircleOutlined style={{ color: '#495054' }} />,
};
const statusTagColor: Record<string, string> = { Imported: 'success', Exported: 'processing', Error: 'error', Processing: 'warning', Pending: 'default' };
const fileTypes = [...new Set(logs.map(l => l.fileType))];
const statuses = ['Imported', 'Exported', 'Error', 'Processing'];

const fmtAud = (v: number) => (v < 0 ? '-$' : '$') + Math.abs(v).toLocaleString('en-AU', { minimumFractionDigits: 2 });

const columns = [
  { title: 'Timestamp', dataIndex: 'timestamp', width: 170 },
  { title: 'File name', dataIndex: 'fileName', ellipsis: true },
  { title: 'File type', dataIndex: 'fileType', width: 200 },
  { title: 'Status', dataIndex: 'status', width: 120,
    render: (v: string) => <Tag icon={statusIcon[v]} color={statusTagColor[v]}>{v}</Tag> },
  { title: 'Records', dataIndex: 'records', width: 100, align: 'right' as const },
  { title: 'Total value', dataIndex: 'totalValue', width: 150, align: 'right' as const,
    render: (v: number) => v > 0 ? fmtAud(v) : <Text type="secondary">—</Text> },
  { title: 'Size', dataIndex: 'size', width: 100, align: 'right' as const },
  { title: 'Message', dataIndex: 'message', ellipsis: true },
];

export default function FileManagement() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<string | null>(null);

  const filtered = logs.filter(l => {
    if (search && !Object.values(l).some(v => String(v).toLowerCase().includes(search.toLowerCase()))) return false;
    if (statusFilter && l.status !== statusFilter) return false;
    if (typeFilter && l.fileType !== typeFilter) return false;
    return true;
  });

  return (
    <>
      <div style={{ background: '#fff', padding: '16px 24px', borderBottom: '1px solid #f0f0f0' }}>
        <Text type="secondary" style={{ fontSize: 14 }}>Payment integrator / Operations / </Text>
        <Text style={{ fontSize: 14 }}>File management</Text>
        <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: 20 }}>File management</Text></div>
      </div>
      <div style={{ padding: 16 }}>
        <Card style={{ borderRadius: 4 }}>
          {/* Toolbar above table */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
            <Space wrap>
              <Search placeholder="Search logs..." allowClear style={{ width: 260 }} onSearch={setSearch} onChange={(e) => !e.target.value && setSearch('')} />
              <Select placeholder="Status" allowClear style={{ width: 140 }} onChange={(v) => setStatusFilter(v || null)}
                options={statuses.map(s => ({ label: s, value: s }))} />
              <Select placeholder="File type" allowClear style={{ width: 220 }} onChange={(v) => setTypeFilter(v || null)}
                options={fileTypes.map(t => ({ label: t, value: t }))} />
            </Space>
            <Space>
              <Button icon={<ReloadOutlined />} onClick={() => message.info('Refreshing...')}>Refresh</Button>
              <Button icon={<ExportOutlined />} type="primary" onClick={() => message.success('Logs exported to CSV')}>Export</Button>
            </Space>
          </div>
          <Table dataSource={filtered} columns={columns} pagination={{ pageSize: 20 }} size="middle" rowKey="key" scroll={{ x: 1200 }}
            expandable={{
              expandedRowRender: (record: LogEntry) => record.errorLog ? (
                <div style={{ padding: '8px 0' }}>
                  <Text strong style={{ fontSize: 13, display: 'block', marginBottom: 8 }}>Error log</Text>
                  {record.errorLog.map((line, i) => (
                    <div key={i} style={{ padding: '4px 0', borderBottom: i < record.errorLog!.length - 1 ? '1px solid #f5f5f5' : undefined }}>
                      <Text style={{ fontSize: 13, fontFamily: 'monospace', color: i < 2 ? '#B81237' : '#495054' }}>{line}</Text>
                    </div>
                  ))}
                </div>
              ) : null,
              rowExpandable: (record: LogEntry) => !!record.errorLog && record.errorLog.length > 0,
            }}
          />
        </Card>
      </div>
    </>
  );
}
