import { Tag } from 'antd';

const config: Record<string, { color: string; bg: string }> = {
  Imported: { color: '#495054', bg: '#EBEBEB' },
  Pending: { color: '#C95000', bg: '#FBEEE5' },
  Processing: { color: '#C95000', bg: '#FBEEE5' },
  Exported: { color: '#008A07', bg: '#E5F6E6' },
  'Ready to export': { color: '#2E5299', bg: '#EAEDF4' },
  'Bank DR': { color: '#C95000', bg: '#FBEEE5' },
  Suspense: { color: '#B81237', bg: '#F7E7EB' },
  Error: { color: '#B81237', bg: '#F7E7EB' },
  PENDING: { color: '#495054', bg: '#EBEBEB' },
  DUPLICATE: { color: '#495054', bg: '#EBEBEB' },
  PROCESSING: { color: '#C95000', bg: '#FBEEE5' },
  COMPLETED: { color: '#008A07', bg: '#E5F6E6' },
  PARSE_ERROR: { color: '#B81237', bg: '#F7E7EB' },
  VALIDATION_ERROR: { color: '#B81237', bg: '#F7E7EB' },
  STORAGE_ERROR: { color: '#B81237', bg: '#F7E7EB' },
};

export default function StatusBadge({ status }: { status: string }) {
  const c = config[status] || config.Imported;
  return (
    <Tag style={{
      color: c.color,
      backgroundColor: c.bg,
      border: 'none',
      borderRadius: 4,
      padding: '2px 8px',
      fontWeight: 600,
      fontSize: 11,
      textTransform: 'uppercase' as const,
      margin: 0,
      ...(status === 'DUPLICATE' ? { textDecoration: 'line-through' } : {}),
    }}>
      {status}
    </Tag>
  );
}
