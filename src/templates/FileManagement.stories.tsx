import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { message, Select, Input, Space } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, SyncOutlined, ClockCircleOutlined, ExportOutlined, ReloadOutlined } from '@ant-design/icons';
import { NswTable } from '../components/NswTable';
import { NswCard } from '../components/NswCard';
import { NswButton } from '../components/NswButton';
import { NswTag } from '../components/NswTag';
import { NswText } from '../components/NswTypography';
import PageShell from './_shared/PageShell';

type LogEntry = { key: string; timestamp: string; fileName: string; fileType: string; status: string; records: number; size: string; message: string };

const logs: LogEntry[] = [
  { key: '1', timestamp: '20/03/2025 06:49:42', fileName: 'WESTPAC_DC_20250320.csv', fileType: 'Direct Credit', status: 'Imported', records: 789, size: '2.4 MB', message: 'Successfully imported 789 records' },
  { key: '2', timestamp: '20/03/2025 06:48:15', fileName: 'WESTPAC_WCC_INV_20250320.csv', fileType: 'Web Credit Card - Invoices', status: 'Imported', records: 54, size: '156 KB', message: 'Successfully imported 54 records' },
  { key: '3', timestamp: '20/03/2025 06:47:30', fileName: 'WESTPAC_WCC_RET_20250320.csv', fileType: 'Web Credit Card - Returns', status: 'Imported', records: 12, size: '34 KB', message: 'Successfully imported 12 records' },
  { key: '4', timestamp: '20/03/2025 06:45:00', fileName: 'AUSPOST_AP_INV_20250320.dat', fileType: 'Australia Post AP Invoices', status: 'Imported', records: 4426, size: '12.8 MB', message: 'Successfully imported 4,426 records' },
  { key: '5', timestamp: '20/03/2025 06:44:12', fileName: 'SNSW_INV_20250320.csv', fileType: 'Service NSW Invoices', status: 'Error', records: 0, size: '8.1 MB', message: 'Parse error: unexpected delimiter at line 2341' },
  { key: '6', timestamp: '20/03/2025 06:43:00', fileName: 'BPAY_INV_20250320.csv', fileType: 'BPAY - Invoices', status: 'Imported', records: 342, size: '980 KB', message: 'Successfully imported 342 records' },
  { key: '7', timestamp: '20/03/2025 06:42:15', fileName: 'BPAY_RET_20250320.csv', fileType: 'BPAY - Returns', status: 'Imported', records: 0, size: '1 KB', message: 'Empty file - 0 records' },
  { key: '8', timestamp: '20/03/2025 06:40:00', fileName: 'DD_20250320.csv', fileType: 'Direct Debit', status: 'Processing', records: 1234, size: '3.6 MB', message: 'Processing 1,234 records...' },
  { key: '9', timestamp: '19/03/2025 18:30:00', fileName: 'EXPORT_RECOUPS_20250319.dat', fileType: 'Export - RECOUPS', status: 'Exported', records: 5200, size: '15.2 MB', message: 'Exported 5,200 records to RECOUPS Client' },
  { key: '10', timestamp: '19/03/2025 18:25:00', fileName: 'EXPORT_SUSPENSE_20250319.dat', fileType: 'Export - Suspense', status: 'Exported', records: 1890, size: '5.4 MB', message: 'Exported 1,890 records to RECOUPS Suspense' },
  { key: '11', timestamp: '19/03/2025 06:50:00', fileName: 'WESTPAC_DC_20250319.csv', fileType: 'Direct Credit', status: 'Imported', records: 631, size: '1.9 MB', message: 'Successfully imported 631 records' },
  { key: '12', timestamp: '19/03/2025 06:48:00', fileName: 'AUSPOST_AP_INV_20250319.dat', fileType: 'Australia Post AP Invoices', status: 'Imported', records: 3998, size: '11.5 MB', message: 'Successfully imported 3,998 records' },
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

const columns = [
  { title: 'Timestamp', dataIndex: 'timestamp', width: 170 },
  { title: 'File name', dataIndex: 'fileName', ellipsis: true },
  { title: 'File type', dataIndex: 'fileType', width: 200 },
  { title: 'Status', dataIndex: 'status', width: 120,
    render: (v: string) => <NswTag icon={statusIcon[v]} color={statusTagColor[v]}>{v}</NswTag> },
  { title: 'Records', dataIndex: 'records', width: 100, align: 'right' as const },
  { title: 'Size', dataIndex: 'size', width: 100, align: 'right' as const },
  { title: 'Message', dataIndex: 'message', ellipsis: true },
];

function FileManagementPage() {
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
    <PageShell selectedKey="file-management" breadcrumb={[{ label: 'Payment integrator' }, { label: 'Operations' }, { label: 'File management', active: true }]} title="File management">
      <NswCard style={{ borderRadius: 4 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
          <Space wrap>
            <Input.Search placeholder="Search logs..." allowClear style={{ width: 260 }} onSearch={(v: string) => setSearch(v)} onChange={(e: any) => !e.target.value && setSearch('')} />
            <Select placeholder="Status" allowClear style={{ width: 140 }} onChange={(v: string) => setStatusFilter(v || null)} options={statuses.map(s => ({ label: s, value: s }))} />
            <Select placeholder="File type" allowClear style={{ width: 220 }} onChange={(v: string) => setTypeFilter(v || null)} options={fileTypes.map(t => ({ label: t, value: t }))} />
          </Space>
          <Space>
            <NswButton variant="secondary" icon={<ReloadOutlined />} onClick={() => message.info('Refreshing...')}>Refresh</NswButton>
            <NswButton variant="primary" icon={<ExportOutlined />} onClick={() => message.success('Logs exported to CSV')}>Export</NswButton>
          </Space>
        </div>
        <NswTable dataSource={filtered} columns={columns} pagination={{ pageSize: 20 }} size="middle" rowKey="key" scroll={{ x: 1100 }} />
      </NswCard>
    </PageShell>
  );
}

const meta: Meta = {
  title: 'Payment Integrator Demo/File Management',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const Default: StoryObj = { render: () => <FileManagementPage /> };
