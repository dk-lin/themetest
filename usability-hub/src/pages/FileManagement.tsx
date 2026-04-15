import { useState } from 'react';
import { Typography, Table, Card, Button, Input, Space, Select, message, Timeline, Alert, Modal, Upload, Tabs } from 'antd';
import { ExportOutlined, ReloadOutlined, UploadOutlined } from '@ant-design/icons';
import StatusBadge from '../components/StatusBadge';
import { nswTokens } from '../theme';

const { Text } = Typography;
const { Search } = Input;

type TimelineStep = { time: string; label: string; status: 'success' | 'error' | 'processing' | 'default' };
type LogEntry = { key: string; timestamp: string; fileName: string; fileType: string; status: string; records: number; totalValue: number; size: string; message: string; errorLog?: string[]; timeline: TimelineStep[] };

const fmtAud = (v: number) => '$' + Math.abs(v).toLocaleString('en-AU', { minimumFractionDigits: 2 });

function buildTimeline(status: string, timestamp: string, message: string): TimelineStep[] {
  const steps: TimelineStep[] = [
    { time: timestamp, label: 'File received from source', status: 'success' },
    { time: timestamp, label: 'File validation passed', status: 'success' },
  ];
  if (status === 'Error') {
    steps[1] = { time: timestamp, label: 'File validation failed', status: 'error' };
    steps.push({ time: timestamp, label: message, status: 'error' });
  } else if (status === 'Processing') {
    steps.push({ time: timestamp, label: 'Parsing records...', status: 'processing' });
  } else if (status === 'Imported') {
    steps.push({ time: timestamp, label: 'Records parsed and validated', status: 'success' });
    steps.push({ time: timestamp, label: message, status: 'success' });
    steps.push({ time: timestamp, label: 'Transactions created in EPS', status: 'success' });
  } else if (status === 'Exported') {
    steps.push({ time: timestamp, label: 'Records parsed and validated', status: 'success' });
    steps.push({ time: timestamp, label: message, status: 'success' });
    steps.push({ time: timestamp, label: 'Export file generated', status: 'success' });
    steps.push({ time: timestamp, label: 'Delivered to destination', status: 'success' });
  }
  return steps;
}

const logs: LogEntry[] = [
  { key: '1', timestamp: '20/03/2025 06:45:00', fileName: 'WESTPAC_DC_20250320.csv', fileType: 'Direct Credit', status: 'Imported', records: 789, totalValue: 12450230.10, size: '2.4 MB', message: 'Successfully imported 789 records' },
  { key: '2', timestamp: '20/03/2025 06:45:00', fileName: 'WESTPAC_WCC_INV_20250320.csv', fileType: 'Web Credit Card - Invoices', status: 'Imported', records: 54, totalValue: 2076689.83, size: '156 KB', message: 'Successfully imported 54 records' },
  { key: '3', timestamp: '20/03/2025 06:45:00', fileName: 'WESTPAC_WCC_RET_20250320.csv', fileType: 'Web Credit Card - Returns', status: 'Imported', records: 12, totalValue: 45230.10, size: '34 KB', message: 'Successfully imported 12 records' },
  { key: '4', timestamp: '20/03/2025 06:45:00', fileName: 'AUSPOST_AP_INV_20250320.dat', fileType: 'Australia Post AP Invoices', status: 'Imported', records: 4426, totalValue: 1077623.30, size: '12.8 MB', message: 'Successfully imported 4,426 records' },
  { key: '5', timestamp: '20/03/2025 06:45:00', fileName: 'SNSW_INV_20250320.csv', fileType: 'Service NSW Invoices', status: 'Imported', records: 156, totalValue: 37358.35, size: '245 KB', message: 'Successfully imported 156 records' },
  { key: '6', timestamp: '20/03/2025 06:45:00', fileName: 'BPAY_INV_20250320_064300.txt', fileType: 'BPAY - Invoices', status: 'Error', records: 1846, totalValue: 8561694.06, size: '980 KB', message: 'ERROR 5001: Line length > 200 at line 1,847 (247 chars) — 495 records rejected',
    errorLog: [
      'ERROR 5001: Invalid line format — line 1,847 is 247 characters (expected 200)',
      'Raw line 1847: 50   456RETURN_NUM_6789     000002000000045623456789012345678901220240220JOHNSON & JOHNSON PACIFIC PTY LTD...',
      'Field: Customer Reference (pos 55-74) overflow — value exceeds 20-char fixed width',
      'ERROR 5034: Payment count mismatch — trailer says 2,341 records, parsed 1,846 valid + 495 rejected',
      'Partial import: 1,846 of 2,341 records imported. 495 records skipped.',
      'Resolution: Contact BPAY (CSL) to truncate Customer Reference field to 20 chars max per CAF spec',
    ]},
  { key: '7', timestamp: '20/03/2025 06:45:00', fileName: 'BPAY_RET_20250320_064215.txt', fileType: 'BPAY - Returns', status: 'Imported', records: 2, totalValue: 892371.29, size: '1 KB', message: 'Successfully imported 2 records' },
  { key: '8', timestamp: '20/03/2025 06:45:00', fileName: 'DD_20250320.csv', fileType: 'Direct Debit', status: 'Imported', records: 1234, totalValue: 3171037.52, size: '3.6 MB', message: 'Successfully imported 1,234 records' },
  { key: '8b', timestamp: '20/03/2025 06:45:00', fileName: 'WESTPAC_IVR_INV_20250320.csv', fileType: 'IVR Credit Card - Invoices', status: 'Imported', records: 38, totalValue: 218899.00, size: '42 KB', message: 'Successfully imported 38 records' },
  { key: '9', timestamp: '19/03/2025 18:30:00', fileName: 'EXPORT_RECOUPS_20250319.dat', fileType: 'Export - RECOUPS', status: 'Exported', records: 7200, totalValue: 38456789.12, size: '22.8 MB', message: 'Exported 7,200 records to RECOUPS Client' },
  { key: '10', timestamp: '19/03/2025 18:25:00', fileName: 'EXPORT_SUSPENSE_20250319.dat', fileType: 'Export - Suspense', status: 'Exported', records: 1200, totalValue: 3427336.38, size: '680 KB', message: 'Exported 1,200 records to RECOUPS Suspense' },
  { key: '11', timestamp: '19/03/2025 06:45:00', fileName: 'WESTPAC_DC_20250319.csv', fileType: 'Direct Credit', status: 'Imported', records: 631, totalValue: 10234100.00, size: '1.9 MB', message: 'Successfully imported 631 records' },
  { key: '12', timestamp: '19/03/2025 06:45:00', fileName: 'AUSPOST_AP_INV_20250319.dat', fileType: 'Australia Post AP Invoices', status: 'Imported', records: 3998, totalValue: 1346445.51, size: '11.5 MB', message: 'Successfully imported 3,998 records' },
  { key: '13', timestamp: '19/03/2025 06:45:00', fileName: 'WESTPAC_WCC_INV_20250319.csv', fileType: 'Web Credit Card - Invoices', status: 'Imported', records: 48, totalValue: 1534210.45, size: '98 KB', message: 'Successfully imported 48 records' },
  { key: '14', timestamp: '19/03/2025 06:45:00', fileName: 'SNSW_INV_20250319.csv', fileType: 'Service NSW Invoices', status: 'Imported', records: 323, totalValue: 48016.85, size: '412 KB', message: 'Successfully imported 323 records' },
  { key: '15', timestamp: '19/03/2025 06:45:00', fileName: 'BPAY_INV_20250319_064500.txt', fileType: 'BPAY - Invoices', status: 'Imported', records: 1000, totalValue: 3306219.14, size: '820 KB', message: 'Successfully imported 1,000 records' },
].map(l => ({ ...l, timeline: buildTimeline(l.status, l.timestamp, l.message) }));

const fileTypes = [...new Set(logs.map(l => l.fileType))];
const statuses = ['Imported', 'Exported', 'Error', 'Processing'];

const columns = [
  { title: 'Status', dataIndex: 'status', width: 130, render: (v: string) => <StatusBadge status={v} /> },
  { title: 'Timestamp', dataIndex: 'timestamp', width: 170 },
  { title: 'File name', dataIndex: 'fileName', ellipsis: true },
  { title: 'File type', dataIndex: 'fileType', width: 200 },
  { title: 'Records', dataIndex: 'records', width: 100, align: 'right' as const },
  { title: 'Total value', dataIndex: 'totalValue', width: 150, align: 'right' as const,
    render: (v: number) => v > 0 ? fmtAud(v) : <Text type="secondary">—</Text> },
  { title: 'Size', dataIndex: 'size', width: 100, align: 'right' as const },
];

const timelineColor: Record<string, string> = { success: 'green', error: 'red', processing: 'blue', default: 'gray' };

export default function FileManagement({ defaultState }: { defaultState?: 'split' | 'error' | 'upload' }) {
  const errorFile = logs.find(l => l.status === 'Error');

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<string | null>(null);
  const [selected, setSelected] = useState<LogEntry | null>(() => {
    if (defaultState === 'split') return logs[0] || null;
    if (defaultState === 'error') return errorFile || null;
    return null;
  });
  const [uploadOpen, setUploadOpen] = useState(() => defaultState === 'upload');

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
        <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text strong style={{ fontSize: 20 }}>File management</Text>
          <Button icon={<UploadOutlined />} onClick={() => setUploadOpen(true)}>Manual upload</Button>
        </div>
      </div>
      <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
        {/* Left: Table */}
        <div style={{ flex: selected ? '0 0 65%' : '1', overflow: 'auto', padding: 16 }}>
          <Card style={{ borderRadius: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
              <Space wrap>
                <Search placeholder="Search logs..." allowClear style={{ width: 260 }} onSearch={setSearch} onChange={(e) => !e.target.value && setSearch('')} />
                <Select placeholder="Status" allowClear style={{ width: 140 }} onChange={(v) => setStatusFilter(v || null)} options={statuses.map(s => ({ label: s, value: s }))} />
                <Select placeholder="File type" allowClear style={{ width: 220 }} onChange={(v) => setTypeFilter(v || null)} options={fileTypes.map(t => ({ label: t, value: t }))} />
              </Space>
              <Space>
                <Button icon={<ReloadOutlined />} onClick={() => message.info('Refreshing...')}>Refresh</Button>
              </Space>
            </div>
            <Table dataSource={filtered} columns={columns} pagination={{ pageSize: 20 }} size="middle" rowKey="key" scroll={{ x: 1000 }}
              onRow={(record) => ({
                onClick: () => setSelected(selected?.key === record.key ? null : record),
                style: { cursor: 'pointer', background: selected?.key === record.key ? nswTokens.brand.light : undefined },
              })}
            />
          </Card>
        </div>

        {/* Right: File timeline */}
        {selected && (
          <div style={{ flex: '0 0 35%', overflow: 'hidden', background: '#fff', display: 'flex', flexDirection: 'column', height: '100%', borderLeft: '1px solid #f0f0f0' }}>
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
              <div>
                <Text strong style={{ fontSize: 14, display: 'block' }}>{selected.fileName}</Text>
              </div>
              <Button onClick={() => setSelected(null)}>Close</Button>
            </div>
            <div style={{ flex: 1, overflow: 'auto', padding: '0 24px 24px' }}>
              <Tabs defaultActiveKey="details" items={[
                { key: 'details', label: 'Details', children: (
                  <div>
                    {selected.errorLog && (
                      <Alert type="error" banner message={selected.errorLog[0]} style={{ marginBottom: 16 }} />
                    )}
                    <div style={{ marginBottom: 24 }}>
                      {[
                        { label: 'File type', value: selected.fileType },
                        { label: 'Records', value: selected.records.toLocaleString() },
                        { label: 'Total value', value: selected.totalValue > 0 ? fmtAud(selected.totalValue) : '—' },
                        { label: 'Size', value: selected.size },
                        { label: 'Status', value: selected.status, isStatus: true },
                      ].map(f => (
                        <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f0f0f0' }}>
                          <Text type="secondary" style={{ fontSize: 13 }}>{f.label}</Text>
                          {f.isStatus ? <StatusBadge status={f.value} /> : <Text style={{ fontSize: 13 }}>{f.value}</Text>}
                        </div>
                      ))}
                    </div>
                    <Text strong style={{ fontSize: 14, display: 'block', marginBottom: 12 }}>Processing history</Text>
                    <Timeline items={selected.timeline.map((step) => ({
                      color: timelineColor[step.status],
                      children: (<div><Text style={{ fontSize: 13 }}>{step.label}</Text><br /><Text type="secondary" style={{ fontSize: 12 }}>{step.time}</Text></div>),
                    }))} />
                  </div>
                )},
                ...(selected.errorLog ? [{ key: 'logs', label: 'Logs', children: (
                  <div>
                    <Alert type="error" banner message={selected.message} style={{ marginBottom: 16 }} />
                    <div style={{ background: '#1e1e1e', borderRadius: 4, padding: 16, fontFamily: 'monospace', fontSize: 12, lineHeight: '20px', color: '#d4d4d4', overflowX: 'auto' }}>
                      {selected.errorLog.map((line, i) => (
                        <div key={i} style={{ color: line.startsWith('ERROR') || line.startsWith('Raw line') ? '#f48771' : line.startsWith('Resolution') ? '#89d185' : '#d4d4d4' }}>
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                )}] : []),
              ]} />
            </div>
          </div>
        )}
      </div>

      <Modal title="Manual file upload" open={uploadOpen} onCancel={() => setUploadOpen(false)}
        onOk={() => { setUploadOpen(false); message.success('File uploaded successfully'); }}
        okText="Upload">
        <Upload.Dragger name="file" multiple={false} beforeUpload={() => false} accept=".csv,.txt,.dat">
          <p style={{ fontSize: 32, color: '#ccc', marginBottom: 8 }}><UploadOutlined /></p>
          <p>Click or drag a file to upload</p>
          <p style={{ color: '#999', fontSize: 12 }}>Supports .csv, .txt, .dat files</p>
        </Upload.Dragger>
      </Modal>
    </>
  );
}
