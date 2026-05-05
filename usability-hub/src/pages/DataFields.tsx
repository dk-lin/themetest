import { Typography, Table, Card, Tag, Tabs } from 'antd';
import { nswTokens, pageHeader } from '../theme';

const { Text } = Typography;

type FieldRow = { key: string; page: string; field: string; source: string; type: string };

const fields: FieldRow[] = [
  { key: '1', page: 'Status', field: 'Files — Received count', source: 'Derived from files', type: 'number' },
  { key: '2', page: 'Status', field: 'Files — Imported count', source: 'Derived from files', type: 'number' },
  { key: '3', page: 'Status', field: 'Files — Unprocessed count', source: 'Derived (IMPORTED status)', type: 'number' },
  { key: '4', page: 'Status', field: 'Files — Errors count', source: 'Derived (ERROR status)', type: 'number' },
  { key: '5', page: 'Status', field: 'Transactions — Imported', source: 'Derived from files', type: 'number' },
  { key: '6', page: 'Status', field: 'Transactions — Exported', source: 'Hardcoded (scenario)', type: 'number' },
  { key: '7', page: 'Status', field: 'Transactions — Errors', source: 'Hardcoded (scenario)', type: 'number' },
  { key: '8', page: 'Status', field: 'Totals — Imported', source: 'Derived from files', type: 'currency' },
  { key: '9', page: 'Status', field: 'Totals — Exported', source: 'Hardcoded (scenario)', type: 'currency' },
  { key: '10', page: 'Status', field: 'Totals — Errors', source: 'Hardcoded (scenario)', type: 'currency' },
  { key: '11', page: 'Status', field: 'Files received table', source: 'Hardcoded + scenario-driven', type: 'mixed' },
  { key: '20', page: 'Transactions', field: 'All columns', source: 'JSON (transactions.json)', type: 'mixed' },
  { key: '21', page: 'Transactions', field: 'Revenue Type / Period / Status', source: 'Hardcoded (cycled)', type: 'enum' },
  { key: '30', page: 'Error Resolution', field: 'Transaction fields', source: 'JSON (transactions.json)', type: 'mixed' },
  { key: '31', page: 'Error Resolution', field: 'Error codes', source: 'Hardcoded (per channel)', type: 'string' },
  { key: '32', page: 'Error Resolution', field: 'Audit log', source: 'Hardcoded + user actions', type: 'array' },
  { key: '40', page: 'File Management', field: 'File log entries', source: 'Hardcoded', type: 'mixed' },
  { key: '41', page: 'File Management', field: 'Error log (BPAY)', source: 'Hardcoded (CAF spec)', type: 'array' },
  { key: '42', page: 'File Management', field: 'Processing timeline', source: 'Derived from status', type: 'array' },
  { key: '50', page: 'Import Reconciliation', field: 'Summary table', source: 'Hardcoded', type: 'mixed' },
  { key: '51', page: 'Import Reconciliation', field: 'Shorts & overs', source: 'Hardcoded (editable)', type: 'currency' },
  { key: '52', page: 'Import Reconciliation', field: 'Closing balance', source: 'Hardcoded (editable)', type: 'currency' },
  { key: '53', page: 'Import Reconciliation', field: 'Transfer amounts', source: 'Hardcoded (auto-balance)', type: 'currency' },
  { key: '60', page: 'Export Reconciliation', field: 'EPS / Recoups amounts', source: 'Hardcoded', type: 'currency' },
  { key: '70', page: 'Payment Channels', field: 'Channel breakdown', source: 'Hardcoded', type: 'mixed' },
  { key: '80', page: 'Search', field: 'Results', source: 'JSON (transactions.json)', type: 'mixed' },
  { key: '90', page: 'Reversals', field: 'DEBIT transactions', source: 'JSON (transactions.json)', type: 'mixed' },
];

const sourceColor = (s: string) => s.startsWith('JSON') ? 'processing' : s.startsWith('Derived') ? 'warning' : 'default';

type DefRow = { key: string; term: string; definition: string; context: string };

const statusDefs: DefRow[] = [
  { key: 's1', term: 'IMPORTED', definition: 'File has been received and successfully parsed into the system. Transactions are created but not yet exported.', context: 'Status page, File Management' },
  { key: 's2', term: 'EXPORTED', definition: 'File transactions have been exported to line-of-business systems (RECOUPS). Reconciliation can proceed.', context: 'Status page, File Management' },
  { key: 's3', term: 'ERROR', definition: 'File was received but could not be imported due to a processing error (e.g. CAF format violation, line length exceeded).', context: 'Status page, File Management' },
  { key: 's4', term: 'NOT RECEIVED', definition: 'Expected file has not been received from the source system within the expected timeframe.', context: 'Status page (file-missing scenario)' },
  { key: 's5', term: 'Processing', definition: 'File is currently being parsed and validated. Transactions are being created.', context: 'File Management' },
  { key: 's6', term: 'Imported (transaction)', definition: 'Transaction has been created from a file import but not yet allocated or exported.', context: 'Transactions, Error Resolution' },
  { key: 's7', term: 'Exported (transaction)', definition: 'Transaction has been successfully exported to RECOUPS.', context: 'Transactions, Error Resolution' },
  { key: 's8', term: 'Error (transaction)', definition: 'Transaction could not be processed — requires manual review in Error Resolution.', context: 'Transactions, Error Resolution' },
  { key: 's9', term: 'Suspense', definition: 'Transaction could not be automatically allocated to a client — requires manual allocation.', context: 'Transactions, Error Resolution' },
  { key: 's10', term: 'Ready to export', definition: 'Transaction has been reviewed and approved for export in the next export run.', context: 'Error Resolution' },
  { key: 's11', term: 'Bank DR', definition: 'Bank direct debit dishonour or reversal — funds returned to payer.', context: 'Transactions' },
  { key: 's12', term: 'Pending', definition: 'Transaction is awaiting confirmation from payment gateway or source system.', context: 'Transactions' },
];

const cardDefs: DefRow[] = [
  { key: 'c1', term: 'Files — Received', definition: 'Total number of payment files received from all channels (excludes NOT RECEIVED). Count of files that arrived in S3.', context: 'Status page' },
  { key: 'c2', term: 'Files — Imported', definition: 'Number of files successfully imported (IMPORTED + EXPORTED status). These files have been parsed and transactions created.', context: 'Status page' },
  { key: 'c3', term: 'Files — Unprocessed', definition: 'Number of imported files that have not yet been exported. These are IMPORTED status only (not EXPORTED).', context: 'Status page' },
  { key: 'c4', term: 'Files — Errors', definition: 'Number of files that failed import due to processing errors. Requires investigation in File Management.', context: 'Status page' },
  { key: 'c5', term: 'Transactions — Imported', definition: 'Total transaction count across all successfully imported files.', context: 'Status page' },
  { key: 'c6', term: 'Transactions — Exported', definition: 'Number of transactions exported to RECOUPS. Zero before export runs.', context: 'Status page' },
  { key: 'c7', term: 'Transactions — Errors', definition: 'Number of transactions in error or suspense state. Includes carried-over errors from previous days.', context: 'Status page' },
  { key: 'c8', term: 'Totals — Imported', definition: 'Dollar value of all imported transactions. Sum of amounts from IMPORTED files.', context: 'Status page' },
  { key: 'c9', term: 'Totals — Exported', definition: 'Dollar value of exported transactions. Zero before export runs.', context: 'Status page' },
  { key: 'c10', term: 'Totals — Errors', definition: 'Dollar value of transactions in error. Carried-over from previous day or generated during export.', context: 'Status page' },
  { key: 'c11', term: 'Totals — Diff', definition: 'Difference between imported and exported values. Represents unreconciled amount.', context: 'Status page' },
  { key: 'c12', term: 'Pipeline health', definition: 'Overall system health indicator. Green when no critical errors.', context: 'Status page header' },
];

export default function DataFields() {
  return (
    <>
      <div style={pageHeader}>
        <Text type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>Payment integrator / System / </Text>
        <Text style={{ fontSize: nswTokens.typography.size.sm }}>Data fields</Text>
        <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: nswTokens.typography.size.xl }}>Data fields reference</Text></div>
      </div>
      <div style={{ padding: 24 }}>
        <Card style={{ borderRadius: 4 }}>
          <Tabs defaultActiveKey="fields" items={[
            { key: 'fields', label: 'Data fields', children: (
              <div>
                <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
                  All data fields used across the application. Source indicates whether the value comes from JSON test data, is hardcoded, or derived.
                </Text>
                <Table dataSource={fields} rowKey="key" size="small" pagination={false}
                  columns={[
                    { title: 'Page', dataIndex: 'page', width: 160, filters: [...new Set(fields.map(f => f.page))].map(p => ({ text: p, value: p })), onFilter: (v, r) => r.page === v },
                    { title: 'Field', dataIndex: 'field' },
                    { title: 'Source', dataIndex: 'source', width: 260, render: (v: string) => <Tag color={sourceColor(v)} style={{ margin: 0 }}>{v}</Tag> },
                    { title: 'Type', dataIndex: 'type', width: 100 },
                  ]}
                />
              </div>
            )},
            { key: 'statuses', label: 'Status definitions', children: (
              <div>
                <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
                  Definitions for all status values used across the application.
                </Text>
                <Table dataSource={statusDefs} rowKey="key" size="small" pagination={false}
                  columns={[
                    { title: 'Status', dataIndex: 'term', width: 160 },
                    { title: 'Definition', dataIndex: 'definition' },
                    { title: 'Used in', dataIndex: 'context', width: 220 },
                  ]}
                />
              </div>
            )},
            { key: 'cards', label: 'Card definitions', children: (
              <div>
                <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
                  Definitions for all summary card values on the Status page.
                </Text>
                <Table dataSource={cardDefs} rowKey="key" size="small" pagination={false}
                  columns={[
                    { title: 'Card / Field', dataIndex: 'term', width: 200 },
                    { title: 'Definition', dataIndex: 'definition' },
                    { title: 'Context', dataIndex: 'context', width: 160 },
                  ]}
                />
              </div>
            )},
          ]} />
        </Card>
      </div>
    </>
  );
}
