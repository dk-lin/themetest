import { useState } from 'react';
import { NswText as Text, NswButton as Button, NswMessage as message, NswTimeline as Timeline, NswModal as Modal, NswUpload as Upload, NswDragger, NswDescriptions as Descriptions, NswTabs as Tabs, NswProTable as ProTable, NswDatePicker as DatePicker } from '../../../src/components';
import type { ProColumns } from '../../../src/components';
import { ReloadOutlined, UploadOutlined, DownloadOutlined } from '../../../src/components';
import StatusBadge from '../components/StatusBadge';
import PageHeader from '../components/PageHeader';
import { nswTokens, splitBorder } from '../theme';

type TimelineStep = { time: string; label: string; status: 'success' | 'error' | 'processing' | 'default' };
type LogEntry = { key: string; timestamp: string; fileName: string; fileType: string; fileExtension: string; status: string; records: number; totalValue: number; size: string; message: string; errorLog?: string[]; timeline: TimelineStep[] };

const fmtAud = (v: number) => '$' + Math.abs(v).toLocaleString('en-AU', { minimumFractionDigits: 2 });

function buildTimeline(status: string, timestamp: string, msg: string): TimelineStep[] {
  const steps: TimelineStep[] = [
    { time: timestamp, label: 'File received from source', status: 'success' },
    { time: timestamp, label: 'File validation passed', status: 'success' },
  ];
  if (status === 'Parse error' || status === 'Validation error' || status === 'Storage error') {
    steps[1] = { time: timestamp, label: 'File validation failed', status: 'error' };
    steps.push({ time: timestamp, label: msg, status: 'error' });
  } else if (status === 'Processing') {
    steps.push({ time: timestamp, label: 'Parsing records...', status: 'processing' });
  } else if (status === 'Completed') {
    steps.push({ time: timestamp, label: 'Records parsed and validated', status: 'success' });
    steps.push({ time: timestamp, label: msg, status: 'success' });
    steps.push({ time: timestamp, label: 'Transactions created in EPS', status: 'success' });
  } else if (status === 'Pending') {
    steps.push({ time: timestamp, label: 'Awaiting processing', status: 'default' });
  } else if (status === 'Duplicate') {
    steps[1] = { time: timestamp, label: 'Duplicate file detected', status: 'error' };
  }
  return steps;
}

const logs: LogEntry[] = [
  { key: '1', timestamp: '20/03/2025 06:45:00', fileName: 'WESTPAC_DC_20250320.csv', fileType: 'Direct Credit', fileExtension: 'csv', status: 'Completed', records: 789, totalValue: 12450230.10, size: '2.4 MB', message: 'Successfully imported 789 records' },
  { key: '2', timestamp: '20/03/2025 06:45:00', fileName: 'WESTPAC_WCC_INV_20250320.csv', fileType: 'Web Credit Card - Invoices', fileExtension: 'csv', status: 'Completed', records: 54, totalValue: 2076689.83, size: '156 KB', message: 'Successfully imported 54 records' },
  { key: '3', timestamp: '20/03/2025 06:45:00', fileName: 'WESTPAC_WCC_RET_20250320.csv', fileType: 'Web Credit Card - Returns', fileExtension: 'csv', status: 'Completed', records: 12, totalValue: 45230.10, size: '34 KB', message: 'Successfully imported 12 records' },
  { key: '4', timestamp: '20/03/2025 06:45:00', fileName: 'AUSPOST_AP_INV_20250320.dat', fileType: 'Australia Post AP Invoices', fileExtension: 'dat', status: 'Completed', records: 4426, totalValue: 1077623.30, size: '12.8 MB', message: 'Successfully imported 4,426 records' },
  { key: '5', timestamp: '20/03/2025 06:45:00', fileName: 'SNSW_INV_20250320.csv', fileType: 'Service NSW Invoices', fileExtension: 'csv', status: 'Completed', records: 156, totalValue: 37358.35, size: '245 KB', message: 'Successfully imported 156 records' },
  { key: '6', timestamp: '20/03/2025 06:45:00', fileName: 'BPAY_INV_20250320_064300.txt', fileType: 'BPAY - Invoices', fileExtension: 'txt', status: 'Parse error', records: 1846, totalValue: 8561694.06, size: '980 KB', message: 'ERROR 5001: Line length > 200 at line 1,847 (247 chars) — 495 records rejected',
    errorLog: [
      'ERROR 5001: Invalid line format — line 1,847 is 247 characters (expected 200)',
      'Raw line 1847: 50   456RETURN_NUM_6789     000002000000045623456789012345678901220240220JOHNSON & JOHNSON PACIFIC PTY LTD...',
      'Field: Customer Reference (pos 55-74) overflow — value exceeds 20-char fixed width',
      'ERROR 5034: Payment count mismatch — trailer says 2,341 records, parsed 1,846 valid + 495 rejected',
      'Partial import: 1,846 of 2,341 records imported. 495 records skipped.',
      'Resolution: Contact BPAY (CSL) to truncate Customer Reference field to 20 chars max per CAF spec',
    ]},
  { key: '7', timestamp: '20/03/2025 06:45:00', fileName: 'BPAY_RET_20250320_064215.txt', fileType: 'BPAY - Returns', fileExtension: 'txt', status: 'Completed', records: 2, totalValue: 892371.29, size: '1 KB', message: 'Successfully imported 2 records' },
  { key: '8', timestamp: '20/03/2025 06:45:00', fileName: 'DD_20250320.csv', fileType: 'Direct Debit', fileExtension: 'csv', status: 'Completed', records: 1234, totalValue: 3171037.52, size: '3.6 MB', message: 'Successfully imported 1,234 records' },
  { key: '8b', timestamp: '20/03/2025 06:45:00', fileName: 'WESTPAC_IVR_INV_20250320.csv', fileType: 'IVR Credit Card - Invoices', fileExtension: 'csv', status: 'Completed', records: 38, totalValue: 218899.00, size: '42 KB', message: 'Successfully imported 38 records' },
  { key: '9', timestamp: '19/03/2025 18:30:00', fileName: 'EXPORT_RECOUPS_20250319.dat', fileType: 'Export - RECOUPS', fileExtension: 'dat', status: 'Completed', records: 7200, totalValue: 38456789.12, size: '22.8 MB', message: 'Exported 7,200 records to RECOUPS Client' },
  { key: '10', timestamp: '19/03/2025 18:25:00', fileName: 'EXPORT_SUSPENSE_20250319.dat', fileType: 'Export - Suspense', fileExtension: 'dat', status: 'Completed', records: 1200, totalValue: 3427336.38, size: '680 KB', message: 'Exported 1,200 records to RECOUPS Suspense' },
  { key: '11', timestamp: '19/03/2025 06:45:00', fileName: 'WESTPAC_DC_20250319.csv', fileType: 'Direct Credit', fileExtension: 'csv', status: 'Completed', records: 631, totalValue: 10234100.00, size: '1.9 MB', message: 'Successfully imported 631 records' },
  { key: '12', timestamp: '19/03/2025 06:45:00', fileName: 'AUSPOST_AP_INV_20250319.dat', fileType: 'Australia Post AP Invoices', fileExtension: 'dat', status: 'Completed', records: 3998, totalValue: 1346445.51, size: '11.5 MB', message: 'Successfully imported 3,998 records' },
  { key: '13', timestamp: '19/03/2025 06:45:00', fileName: 'WESTPAC_WCC_INV_20250319.csv', fileType: 'Web Credit Card - Invoices', fileExtension: 'csv', status: 'Completed', records: 48, totalValue: 1534210.45, size: '98 KB', message: 'Successfully imported 48 records' },
  { key: '14', timestamp: '19/03/2025 06:45:00', fileName: 'SNSW_INV_20250319.csv', fileType: 'Service NSW Invoices', fileExtension: 'csv', status: 'Completed', records: 323, totalValue: 48016.85, size: '412 KB', message: 'Successfully imported 323 records' },
  { key: '15', timestamp: '19/03/2025 06:45:00', fileName: 'BPAY_INV_20250319_064500.txt', fileType: 'BPAY - Invoices', fileExtension: 'txt', status: 'Completed', records: 1000, totalValue: 3306219.14, size: '820 KB', message: 'Successfully imported 1,000 records' },
  { key: '16', timestamp: '20/03/2025 07:10:00', fileName: 'WESTPAC_DC_20250320_RERUN.csv', fileType: 'Direct Credit', fileExtension: 'csv', status: 'Duplicate', records: 0, totalValue: 0, size: '2.4 MB', message: 'Duplicate file detected — CRC32 matches WESTPAC_DC_20250320.csv' },
  { key: '17', timestamp: '20/03/2025 07:15:00', fileName: 'SNSW_INV_20250320_BATCH2.xml', fileType: 'Service NSW Invoices', fileExtension: 'xml', status: 'Validation error', records: 0, totalValue: 0, size: '1.2 MB', message: 'Schema validation failed — missing required element <PaymentReference>',
    errorLog: [
      'Validation error: XML schema validation failed',
      'Element: <Transaction> at line 45 missing required child <PaymentReference>',
      'Schema: SNSW_Payment_v2.3.xsd',
      'Resolution: Contact Service NSW to resend file with correct schema version',
    ]},
  { key: '18', timestamp: '20/03/2025 07:20:00', fileName: 'AUSPOST_AP_RET_20250320.caf', fileType: 'Australia Post AP Returns', fileExtension: 'caf', status: 'Pending', records: 0, totalValue: 0, size: '456 KB', message: 'Awaiting processing' },
  { key: '19', timestamp: '20/03/2025 07:22:00', fileName: 'DD_20250320_OVERNIGHT.csv', fileType: 'Direct Debit', fileExtension: 'csv', status: 'Processing', records: 0, totalValue: 0, size: '5.1 MB', message: 'Processing records...' },
  { key: '20', timestamp: '20/03/2025 07:25:00', fileName: 'WESTPAC_WCC_INV_20250320_LATE.csv', fileType: 'Web Credit Card - Invoices', fileExtension: 'csv', status: 'Storage error', records: 0, totalValue: 0, size: '890 KB', message: 'S3 write failed — bucket access denied',
    errorLog: [
      'Storage error: Failed to persist file to S3',
      'Bucket: eps-payment-files-prod',
      'Error: AccessDenied — IAM role does not have s3:PutObject permission',
      'Resolution: Contact platform team to verify IAM role permissions for EPS service account',
    ]},
].map(l => ({ ...l, timeline: buildTimeline(l.status, l.timestamp, l.message) }));

const fileTypes = [...new Set(logs.map(l => l.fileType))];
const fileExtensions = [...new Set(logs.map(l => l.fileExtension))].sort();
const statuses = ['Completed', 'Processing', 'Parse error', 'Validation error', 'Storage error', 'Pending', 'Duplicate'];

const columns: ProColumns<LogEntry>[] = [
  { title: 'Date', dataIndex: 'timestamp', width: 150, ellipsis: true, sorter: (a, b) => {
    const parse = (s: string) => { const [d, t] = s.split(' '); const [dd, mm, yyyy] = d.split('/'); return new Date(`${yyyy}-${mm}-${dd}T${t}`).getTime(); };
    return parse(a.timestamp) - parse(b.timestamp);
  }, defaultSortOrder: 'descend' },
  { title: 'File name', dataIndex: 'fileName', width: 260, ellipsis: true },
  { title: 'Source', dataIndex: 'fileType', width: 180, ellipsis: true, filters: fileTypes.map(s => ({ text: s, value: s })), onFilter: (v, r) => r.fileType === v },
  { title: 'Status', dataIndex: 'status', width: 120, filters: statuses.map(s => ({ text: s, value: s })), onFilter: (v, r) => r.status === v, render: (_, r) => <StatusBadge status={r.status} /> },
  { title: 'Records', dataIndex: 'records', width: 80, align: 'right' as const },
  { title: 'Credits', dataIndex: 'records', width: 80, align: 'right' as const,
    render: (_, r) => !r.fileType.includes('Return') && r.records > 0 ? r.records.toLocaleString() : <Text type="secondary">—</Text> },
  { title: 'Debits', dataIndex: 'records', width: 80, align: 'right' as const,
    render: (_, r) => r.fileType.includes('Return') && r.records > 0 ? r.records.toLocaleString() : <Text type="secondary">—</Text> },
  { title: 'Total', dataIndex: 'totalValue', width: 130, align: 'right' as const, fixed: 'right' as const,
    render: (_, r) => r.totalValue > 0 ? fmtAud(r.totalValue) : <Text type="secondary">—</Text> },
];

const timelineColor: Record<string, string> = { success: 'green', error: 'red', processing: 'blue', default: 'gray' };

/* ── File Data Tab — shows parsed file content per our design principles ── */
type FileRecord = { line: number; amount: number; reference: string; paymentDate: string; remitter: string; status: 'Valid' | 'Parse Error' };

function generateFileRecords(file: LogEntry): { header: Record<string, string>; records: FileRecord[]; footer: Record<string, string> } {
  const header: Record<string, string> = {
    'Format version': '01',
    'Process date': file.timestamp.split(' ')[0],
    'Sender code': file.fileType.includes('BPAY') ? 'CSL' : file.fileType.includes('Post') ? 'AUSPOST' : 'WESTPAC',
    'Batch number': '001',
  };
  const footer: Record<string, string> = {
    'Payment count': String(file.records),
    'Total amount': file.totalValue > 0 ? fmtAud(file.totalValue) : '—',
  };
  const remitters = ['Smith Holdings Pty Ltd', 'Acme Corporation', 'Pacific Trading Co', 'National Services', 'Westfield Management', 'Blue Mountain Estates', 'Harbour City Finance', 'Coastal Development', 'Northern Resources', 'Metro Logistics'];
  const records: FileRecord[] = [];
  const count = Math.min(file.records || 10, 50);
  for (let i = 0; i < count; i++) {
    const isError = (file.status === 'Parse error' || file.status === 'Validation error') && (i === 2 || i === 9);
    records.push({
      line: i + 2,
      amount: isError ? 0 : Math.round((Math.random() * 15000 + 500) * 100) / 100,
      reference: isError ? '' : String(30000000 + Math.floor(Math.random() * 9000000)),
      paymentDate: file.timestamp.split(' ')[0],
      remitter: isError ? '' : remitters[i % remitters.length],
      status: isError ? 'Parse Error' : 'Valid',
    });
  }
  return { header, records, footer };
}

/* ── Sidebar Detail — flat layout with Descriptions ── */
function SidebarDetail({ file }: { file: LogEntry }) {
  const { header, records, footer } = generateFileRecords(file);
  const errorRecords = records.filter(r => r.status === 'Parse Error');

  return (
    <Tabs defaultActiveKey="details" items={[
      { key: 'details', label: 'Details', children: (
        <div>
          <Descriptions column={1} bordered size="small" labelStyle={{ width: 140, whiteSpace: 'nowrap' }} style={{ marginBottom: nswTokens.spacing.lg }}>
            <Descriptions.Item label="Source">{file.fileType}</Descriptions.Item>
            <Descriptions.Item label="Records">{file.records.toLocaleString()}</Descriptions.Item>
            <Descriptions.Item label="Total value">{file.totalValue > 0 ? fmtAud(file.totalValue) : '—'}</Descriptions.Item>
            <Descriptions.Item label="Credit amount">{!file.fileType.includes('Return') && file.totalValue > 0 ? fmtAud(file.totalValue) : '—'}</Descriptions.Item>
            <Descriptions.Item label="Debit amount">{file.fileType.includes('Return') && file.totalValue > 0 ? fmtAud(file.totalValue) : '—'}</Descriptions.Item>
            <Descriptions.Item label="Size">{file.size}</Descriptions.Item>
            <Descriptions.Item label="Status"><StatusBadge status={file.status} /></Descriptions.Item>
          </Descriptions>

          <Text strong style={{ fontSize: nswTokens.typography.size.md, display: 'block', marginBottom: nswTokens.spacing.sm }}>Processing history</Text>
          <Timeline items={file.timeline.map((step) => ({
            color: timelineColor[step.status],
            children: (<div><Text style={{ fontSize: nswTokens.typography.size.sm }}>{step.label}</Text><br /><Text type="secondary" style={{ fontSize: nswTokens.typography.size.xs }}>{step.time}</Text></div>),
          }))} />
        </div>
      )},
      { key: 'filedata', label: 'File data', children: (
        <div>
          {/* Header */}
          <Text strong style={{ fontSize: nswTokens.typography.size.md, display: 'block', marginBottom: nswTokens.spacing.sm }}>Header</Text>
          <Descriptions column={1} bordered size="small" labelStyle={{ width: 140, whiteSpace: 'nowrap' }} style={{ marginBottom: nswTokens.spacing.lg }}>
            {Object.entries(header).map(([k, v]) => (
              <Descriptions.Item key={k} label={k}>{v}</Descriptions.Item>
            ))}
          </Descriptions>

          {/* Records — errors only */}
          <Text strong style={{ fontSize: nswTokens.typography.size.md, display: 'block', marginBottom: nswTokens.spacing.sm }}>Records ({records.length})</Text>
          {errorRecords.length > 0 ? (
            <Descriptions column={1} bordered size="small" labelStyle={{ width: 140, whiteSpace: 'nowrap' }} style={{ marginBottom: nswTokens.spacing.lg }}>
              {errorRecords.map((r) => (
                <Descriptions.Item key={r.line} label={`Line ${r.line}`}>
                  <Text type="danger" style={{ fontSize: nswTokens.typography.size.sm }}>
                    {file.errorLog?.[0] || 'Error type unknown, check logs'}
                  </Text>
                </Descriptions.Item>
              ))}
            </Descriptions>
          ) : (
            <Text type="secondary" style={{ fontSize: nswTokens.typography.size.sm, display: 'block', marginBottom: nswTokens.spacing.lg }}>No errors in records.</Text>
          )}

          {/* Footer */}
          <Text strong style={{ fontSize: nswTokens.typography.size.md, display: 'block', marginBottom: nswTokens.spacing.sm }}>Footer</Text>
          <Descriptions column={1} bordered size="small" labelStyle={{ width: 140, whiteSpace: 'nowrap' }}>
            {Object.entries(footer).map(([k, v]) => (
              <Descriptions.Item key={k} label={k}>{v}</Descriptions.Item>
            ))}
          </Descriptions>
        </div>
      )},
    ]} />
  );
}

export default function FileManagement({ defaultState }: { defaultState?: 'split' | 'error' | 'upload' }) {
  const errorFile = logs.find(l => l.status === 'Parse error' || l.status === 'Validation error' || l.status === 'Storage error');

  const [selected, setSelected] = useState<LogEntry | null>(() => {
    if (defaultState === 'error') return errorFile || null;
    return null;
  });
  const [uploadOpen, setUploadOpen] = useState(() => defaultState === 'upload');

  const filtered = logs;

  // Main file list with sidebar
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <PageHeader breadcrumb="Payment integrator / Operations / File management" title="File management" />
      <style>{`.fm-selected-row > td { background: ${nswTokens.brand.light} !important; } .fm-error-row > td { background: ${nswTokens.status.errorBg} !important; }`}</style>
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Left: Table */}
        <div style={{ flex: selected ? '0 0 50%' : '1', overflow: 'auto', padding: nswTokens.spacing.md }}>
            <ProTable<LogEntry>
              columns={columns}
              dataSource={filtered}
              rowKey="key"
              search={false}
              headerTitle="File imports"
              options={{ reload: true, density: true, setting: true }}
              toolBarRender={() => [
                <DatePicker key="date" format="DD/MM/YYYY" placeholder="Filter by date" allowClear style={{ width: 160 }} />,
                <Button key="upload" icon={<UploadOutlined />} onClick={() => setUploadOpen(true)}>Manual upload</Button>,
              ]}
              scroll={{ x: 1200 }}
              pagination={{ defaultPageSize: 50, showSizeChanger: true }}
              rowClassName={(record) => record.key === selected?.key ? 'fm-selected-row' : ''}
              onRow={(record) => ({
                onClick: () => setSelected(selected?.key === record.key ? null : record),
                style: { cursor: 'pointer' },
              })}
            />
        </div>

        {/* Right: Sidebar detail */}
        {selected && (
          <div style={{ flex: '0 0 50%', overflow: 'hidden', background: nswTokens.grey.white, display: 'flex', flexDirection: 'column', height: '100%', borderLeft: splitBorder }}>
            <div style={{ padding: `${nswTokens.spacing.md}px ${nswTokens.spacing.lg}px`, borderBottom: splitBorder, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
              <Text strong style={{ fontSize: nswTokens.typography.size.md }}>{selected.fileName}</Text>
              <div style={{ display: 'flex', gap: nswTokens.spacing.sm }}>
                <Button icon={<DownloadOutlined />} onClick={() => message.success('File downloaded')}>Download</Button>
                <Button onClick={() => setSelected(null)}>Close</Button>
              </div>
            </div>
            <div style={{ flex: 1, overflow: 'auto', padding: `${nswTokens.spacing.md}px ${nswTokens.spacing.lg}px` }}>
              <SidebarDetail file={selected} />
            </div>
          </div>
        )}
      </div>

      <Modal title="Manual file upload" open={uploadOpen} onCancel={() => setUploadOpen(false)}
        onOk={() => { setUploadOpen(false); message.success('File uploaded successfully'); }}
        okText="Upload">
        <NswDragger label="Upload file" name="file" multiple={false} beforeUpload={() => false} accept=".csv,.txt,.dat">
          <p style={{ fontSize: nswTokens.typography.size.xxxl, color: nswTokens.grey['03'], marginBottom: nswTokens.spacing.sm }}><UploadOutlined /></p>
          <p>Click or drag a file to upload</p>
          <p style={{ color: nswTokens.grey['02'], fontSize: nswTokens.typography.size.xs }}>Supports .csv, .txt, .dat files</p>
        </NswDragger>
      </Modal>
    </div>
  );
}
