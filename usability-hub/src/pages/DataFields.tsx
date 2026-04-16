import { Typography, Table, Card, Tag } from 'antd';

const { Text } = Typography;

type FieldRow = { key: string; page: string; field: string; source: string; type: string };

const fields: FieldRow[] = [
  // Status page
  { key: '1', page: 'Status', field: 'Files — Received count', source: 'Hardcoded', type: 'number' },
  { key: '2', page: 'Status', field: 'Files — Imported count', source: 'Hardcoded', type: 'number' },
  { key: '3', page: 'Status', field: 'Transactions — Imported', source: 'Derived from files', type: 'number' },
  { key: '4', page: 'Status', field: 'Transactions — Exported', source: 'Hardcoded (scenario)', type: 'number' },
  { key: '5', page: 'Status', field: 'Transactions — Errors', source: 'Hardcoded (157 carried over)', type: 'number' },
  { key: '6', page: 'Status', field: 'Totals — Imported', source: 'Derived from files', type: 'currency' },
  { key: '7', page: 'Status', field: 'Totals — Exported', source: 'Hardcoded (scenario)', type: 'currency' },
  { key: '8', page: 'Status', field: 'Totals — Errors', source: 'Hardcoded ($3,116,000 / $254,444.35)', type: 'currency' },
  { key: '9', page: 'Status', field: 'Files received — File type', source: 'Hardcoded', type: 'string' },
  { key: '10', page: 'Status', field: 'Files received — File name', source: 'Hardcoded', type: 'string' },
  { key: '11', page: 'Status', field: 'Files received — Status', source: 'Hardcoded (scenario-driven)', type: 'enum' },
  { key: '12', page: 'Status', field: 'Files received — Date received', source: 'Hardcoded', type: 'DTG' },
  { key: '13', page: 'Status', field: 'Files received — Count', source: 'Hardcoded', type: 'number' },
  { key: '14', page: 'Status', field: 'Files received — Amount', source: 'Hardcoded', type: 'currency' },
  { key: '15', page: 'Status', field: 'Unallocated — Carried Over', source: 'Hardcoded (scenario)', type: 'number' },
  { key: '16', page: 'Status', field: 'Unallocated — Errors Today', source: 'Hardcoded (scenario)', type: 'number' },
  // Transactions
  { key: '20', page: 'Transactions', field: 'Channel', source: 'JSON (transactions.json)', type: 'string' },
  { key: '21', page: 'Transactions', field: 'Transaction ID', source: 'JSON (transactions.json)', type: 'string' },
  { key: '22', page: 'Transactions', field: 'Trace', source: 'JSON (transactions.json) — t.id', type: 'number' },
  { key: '23', page: 'Transactions', field: 'Date', source: 'JSON (transactions.json) — receiptDate', type: 'date' },
  { key: '24', page: 'Transactions', field: 'Client', source: 'JSON (transactions.json) — remitter', type: 'string' },
  { key: '25', page: 'Transactions', field: 'Type', source: 'JSON (transactions.json) — transactionType', type: 'string' },
  { key: '26', page: 'Transactions', field: 'Amount', source: 'JSON (transactions.json)', type: 'currency' },
  { key: '27', page: 'Transactions', field: 'Revenue Type', source: 'Hardcoded (cycled from list)', type: 'enum' },
  { key: '28', page: 'Transactions', field: 'Return Period', source: 'Hardcoded (cycled from list)', type: 'enum' },
  { key: '29', page: 'Transactions', field: 'Status', source: 'Hardcoded (cycled from list)', type: 'enum' },
  // Error Resolution
  { key: '30', page: 'Error Resolution', field: 'All transaction fields', source: 'JSON (transactions.json)', type: 'mixed' },
  { key: '31', page: 'Error Resolution', field: 'Error codes (banner)', source: 'Hardcoded (per channel)', type: 'string' },
  { key: '32', page: 'Error Resolution', field: 'Audit log', source: 'Hardcoded (initial) + user actions', type: 'array' },
  { key: '33', page: 'Error Resolution', field: 'Last updated', source: 'Derived (toDtg)', type: 'DTG' },
  // File Management
  { key: '40', page: 'File Management', field: 'File name', source: 'Hardcoded', type: 'string' },
  { key: '41', page: 'File Management', field: 'File type', source: 'Hardcoded', type: 'string' },
  { key: '42', page: 'File Management', field: 'Status', source: 'Hardcoded', type: 'enum' },
  { key: '43', page: 'File Management', field: 'Records', source: 'Hardcoded', type: 'number' },
  { key: '44', page: 'File Management', field: 'Total value', source: 'Hardcoded', type: 'currency' },
  { key: '45', page: 'File Management', field: 'Error log', source: 'Hardcoded (BPAY CAF spec)', type: 'array' },
  { key: '46', page: 'File Management', field: 'Processing timeline', source: 'Derived from status', type: 'array' },
  // Import Reconciliation
  { key: '50', page: 'Import Reconciliation', field: 'Summary — Source', source: 'Hardcoded', type: 'string' },
  { key: '51', page: 'Import Reconciliation', field: 'Summary — Transaction amount', source: 'Hardcoded', type: 'currency' },
  { key: '52', page: 'Import Reconciliation', field: 'Summary — Bulk Payment', source: 'Hardcoded', type: 'currency' },
  { key: '53', page: 'Import Reconciliation', field: 'Shorts & overs — System', source: 'Hardcoded (editable)', type: 'currency' },
  { key: '54', page: 'Import Reconciliation', field: 'Shorts & overs — Bank', source: 'Hardcoded (editable)', type: 'currency' },
  { key: '55', page: 'Import Reconciliation', field: 'Closing balance', source: 'Hardcoded (editable)', type: 'currency' },
  { key: '56', page: 'Import Reconciliation', field: 'Transfer amounts', source: 'Hardcoded (editable, auto-balance)', type: 'currency' },
  // Export Reconciliation
  { key: '60', page: 'Export Reconciliation', field: 'Revenue Type', source: 'Hardcoded', type: 'string' },
  { key: '61', page: 'Export Reconciliation', field: 'EPS amount', source: 'Hardcoded', type: 'currency' },
  { key: '62', page: 'Export Reconciliation', field: 'Recoups amount', source: 'Hardcoded', type: 'currency' },
  // Payment Channels
  { key: '70', page: 'Payment Channels', field: 'Channel', source: 'Hardcoded', type: 'string' },
  { key: '71', page: 'Payment Channels', field: 'Total count/value', source: 'Hardcoded', type: 'number/currency' },
  { key: '72', page: 'Payment Channels', field: 'Error count/value', source: 'Hardcoded', type: 'number/currency' },
  // Search
  { key: '80', page: 'Search', field: 'Results', source: 'JSON (transactions.json) — filtered', type: 'mixed' },
  // Reversals
  { key: '90', page: 'Reversals', field: 'All fields', source: 'JSON (transactions.json) — DEBIT only', type: 'mixed' },
];

const sourceColor = (s: string) => s.startsWith('JSON') ? 'processing' : s.startsWith('Derived') ? 'warning' : 'default';

export default function DataFields() {
  return (
    <>
      <div style={{ background: '#fff', padding: '16px 24px', borderBottom: '1px solid #f0f0f0' }}>
        <Text type="secondary" style={{ fontSize: 14 }}>Payment integrator / System / </Text>
        <Text style={{ fontSize: 14 }}>Data fields</Text>
        <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: 20 }}>Data fields reference</Text></div>
      </div>
      <div style={{ padding: 24 }}>
        <Card style={{ borderRadius: 4 }}>
          <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
            All data fields used across the application. Source indicates whether the value comes from JSON test data, is hardcoded, or derived from other fields.
          </Text>
          <Table dataSource={fields} rowKey="key" size="small" pagination={false}
            columns={[
              { title: 'Page', dataIndex: 'page', width: 160, filters: [...new Set(fields.map(f => f.page))].map(p => ({ text: p, value: p })), onFilter: (v, r) => r.page === v },
              { title: 'Field', dataIndex: 'field' },
              { title: 'Source', dataIndex: 'source', width: 280, render: (v: string) => <Tag color={sourceColor(v)} style={{ margin: 0 }}>{v}</Tag> },
              { title: 'Type', dataIndex: 'type', width: 120 },
            ]}
          />
        </Card>
      </div>
    </>
  );
}
