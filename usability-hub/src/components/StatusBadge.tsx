import { Tag } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, ExclamationCircleOutlined, ClockCircleOutlined, SyncOutlined } from '@ant-design/icons';

type StatusType = 'Imported' | 'Pending' | 'Exported' | 'Suspense' | 'Error';

const config: Record<string, { color: string; bg: string; icon: any }> = {
  Imported: { color: '#495054', bg: '#EBEBEB', icon: <ClockCircleOutlined /> },
  Pending: { color: '#C95000', bg: '#FBEEE5', icon: <SyncOutlined /> },
  Processing: { color: '#C95000', bg: '#FBEEE5', icon: <SyncOutlined /> },
  Exported: { color: '#008A07', bg: '#E5F6E6', icon: <CheckCircleOutlined /> },
  'Ready to export': { color: '#2E5299', bg: '#EAEDF4', icon: <CheckCircleOutlined /> },
  Suspense: { color: '#B81237', bg: '#F7E7EB', icon: <CloseCircleOutlined /> },
  Error: { color: '#B81237', bg: '#F7E7EB', icon: <ExclamationCircleOutlined /> },
};

export default function StatusBadge({ status }: { status: string }) {
  const c = config[status] || config.Imported;
  return (
    <Tag icon={c.icon} style={{ color: c.color, backgroundColor: c.bg, border: 'none', borderRadius: 4, padding: '2px 8px' }}>
      {status}
    </Tag>
  );
}
