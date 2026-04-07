import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ConfigProvider, Row, Col, Badge } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined, DashboardOutlined, ToolOutlined, SearchOutlined, AuditOutlined, BarChartOutlined, SettingOutlined } from '@ant-design/icons';
import { NswLayout } from '../components/NswLayout';
import { NswMenu } from '../components/NswMenu';
import { NswBreadcrumb } from '../components/NswBreadcrumb';
import { NswTable } from '../components/NswTable';
import { NswDescriptions } from '../components/NswDescriptions';
import { NswCard } from '../components/NswCard';
import { NswBadge } from '../components/NswBadge';
import { NswEmpty } from '../components/NswEmpty';
import { NswTitle, NswText } from '../components/NswTypography';
import { nswTokens } from '../theme';
import nswLogo from '../assets/nsw-government-logo.png';

/* ── Cross-navigation ── */
const storyRoutes: Record<string, string> = {
  status: 'payment-integrator-demo-status-summary--default',
  transactions: 'payment-integrator-demo-transaction-list--default',
};
const nav = (key: string) => {
  const id = storyRoutes[key];
  if (id && window.top) window.top.location.href = window.top.location.pathname + '?path=/story/' + id;
};

/* ── Sidebar ── */
const sideMenuItems = [
  { key: 'status', icon: <DashboardOutlined />, label: 'Status' },
  { key: 'operations', icon: <ToolOutlined />, label: 'Operations', children: [
    { key: 'error-resolution', label: 'Error resolution' },
    { key: 'file-management', label: 'File management' },
    { key: 'suspense-management', label: 'Suspense management' },
  ]},
  { key: 'search', icon: <SearchOutlined />, label: 'Search' },
  { key: 'reconciliation', icon: <AuditOutlined />, label: 'Reconciliation', children: [
    { key: 'import-reconciliation', label: 'Import reconciliation' },
    { key: 'bank-reconciliation', label: 'Bank reconciliation' },
  ]},
  { key: 'reports', icon: <BarChartOutlined />, label: 'Reports', children: [
    { key: 'transactions', label: 'Transactions' },
    { key: 'payment-channels', label: 'Payment channels' },
    { key: 'client', label: 'Client' },
    { key: 'reversals', label: 'Reversals' },
  ]},
  { key: 'system', icon: <SettingOutlined />, label: 'System', children: [
    { key: 'summary', label: 'Summary' },
    { key: 'actions', label: 'Actions' },
    { key: 'audit', label: 'Audit' },
  ]},
];

const siderTheme = { components: { Menu: {
  itemColor: 'rgba(0,0,0,0.85)', itemHoverColor: nswTokens.brand.dark, itemHoverBg: nswTokens.grey.offWhite,
  itemSelectedColor: nswTokens.brand.dark, itemSelectedBg: nswTokens.brand.light,
  itemBg: 'transparent', subMenuItemBg: 'transparent',
  itemBorderRadius: 0, activeBarBorderWidth: 3, fontSize: 14, itemHeight: 40,
}}};

const cardStyle = { borderRadius: nswTokens.borders.radius };

/* ── Stat row: label left, value right, optional badge or color ── */
function StatRow({ label, value, badge, color }: { label: string; value: string | number; badge?: boolean; color?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0', lineHeight: '22px' }}>
      <NswText style={{ fontSize: 14 }}>{label}</NswText>
      {badge ? (
        <Badge count={value} style={{ backgroundColor: nswTokens.status.error }} />
      ) : (
        <NswText style={{ fontSize: 14, ...(color ? { color } : {}) }}>{value}</NswText>
      )}
    </div>
  );
}

/* ── Summary card with title + stat rows ── */
function SummaryStatCard({ title, rows }: { title: string; rows: { label: string; value: string | number; badge?: boolean; color?: string }[] }) {
  return (
    <NswCard style={{ ...cardStyle, height: '100%' }}>
      <NswText strong style={{ fontSize: 16, display: 'block', marginBottom: nswTokens.spacing.md }}>{title}</NswText>
      {rows.map((r) => <StatRow key={r.label} {...r} />)}
    </NswCard>
  );
}

/* ── Detail table card — single unified table inside a card ── */
function DetailTableSection({ title, columns, dataSource, totalRow }: {
  title: string;
  columns: { title: string; dataIndex: string; align?: 'left' | 'right' }[];
  dataSource: Record<string, any>[];
  totalRow: Record<string, string>;
}) {
  return (
    <div style={{ marginBottom: nswTokens.spacing.lg }}>
      <NswText strong style={{ fontSize: 14, display: 'block', marginBottom: nswTokens.spacing.sm }}>{title}</NswText>
      <NswTable
        bordered
        dataSource={dataSource}
        columns={columns.map((c) => ({ ...c, align: c.align as any }))}
        pagination={false}
        size="small"
        rowKey="key"
        summary={() => (
          <NswTable.Summary fixed>
            <NswTable.Summary.Row>
              {columns.map((c, i) => (
                <NswTable.Summary.Cell key={c.dataIndex} index={i} align={c.align as any}>
                  <NswText strong>{totalRow[c.dataIndex] || ''}</NswText>
                </NswTable.Summary.Cell>
              ))}
            </NswTable.Summary.Row>
          </NswTable.Summary>
        )}
      />
    </div>
  );
}

/* ── Data sets ── */
type FileRow = { key: string; fileType: string; count: number; amount: string };
type ExportRow = { key: string; destination: string; count: number; amount: string };
type ErrorRow = { key: string; errorType: string; count: number; amount: string };

const data = {
  default: {
    files: { imported: 16, exported: 14, unprocessed: 2 },
    transactions: { imported: '125,543', exported: '125,000', errors: 99, unprocessed: '175,000' },
    totals: { imported: '303,790,454.15', exported: '303,090,454.15', errors: '700,000.00', diff: '0.00' },
    unprocessedFiles: [
      { key: '1', fileType: 'Service NSW', count: 10, amount: '$1,578,392.00' },
      { key: '2', fileType: 'Australia Post', count: 4999, amount: '$2,689,467.12' },
    ] as FileRow[],
    unprocessedFilesTotal: { count: '8,384', amount: '$3,790,586.23' },
    processedFiles: [
      { key: '1', fileType: 'Direct Credit', count: 631, amount: '$54,333,34.34' },
      { key: '2', fileType: 'BPAY - Returns', count: 0, amount: '$12,456.78' },
      { key: '3', fileType: 'BPAY - Invoices', count: 342, amount: '$9,876.54' },
      { key: '4', fileType: 'Direct Debit', count: 1234, amount: '$7,654.32' },
      { key: '5', fileType: 'Web Credit Card - Returns', count: 4567, amount: '$8,392,234.92' },
      { key: '6', fileType: 'Web Credit Card - Invoices', count: 987, amount: '$9,283,475.83' },
    ] as FileRow[],
    processedFilesTotal: { count: '8,384', amount: '$3,790,586.23' },
    unallocated: [
      { key: '1', errorType: 'Carried Over Errors', count: 1567, amount: '$6,023,819.56' },
      { key: '2', errorType: 'Errors Today', count: 2890, amount: '$7,134,920.67' },
    ] as ErrorRow[],
    unallocatedTotal: { count: '1789', amount: '$1,245,678.90' },
    completedExports: [
      { key: '1', destination: 'RECOUPS Client', count: 1323, amount: '$2,356,789.01' },
      { key: '2', destination: 'RECOUPS Suspense', count: 1890, amount: '$3,467,890.12' },
    ] as ExportRow[],
    completedExportsTotal: { count: '4,323', amount: '$4,578,901.23' },
    awaitingExport: [
      { key: '1', destination: 'RECOUPS Client', count: 631, amount: '$54,333,34.34' },
      { key: '2', destination: 'RECOUPS Client', count: 0, amount: '$12,456.78' },
      { key: '3', destination: 'RECOUPS Unclassified', count: 342, amount: '$9,876.54' },
      { key: '4', destination: 'Transfers', count: 1234, amount: '$7,654.32' },
    ] as ExportRow[],
    awaitingExportTotal: { count: '8,384', amount: '$3,790,586.23' },
  },
  empty: {
    files: { imported: 0, exported: 0, unprocessed: 0 },
    transactions: { imported: '0', exported: '0', errors: 0, unprocessed: '0' },
    totals: { imported: '0.00', exported: '0.00', errors: '0.00', diff: '0.00' },
    unprocessedFiles: [] as FileRow[], unprocessedFilesTotal: { count: '0', amount: '$0.00' },
    processedFiles: [] as FileRow[], processedFilesTotal: { count: '0', amount: '$0.00' },
    unallocated: [] as ErrorRow[], unallocatedTotal: { count: '0', amount: '$0.00' },
    completedExports: [] as ExportRow[], completedExportsTotal: { count: '0', amount: '$0.00' },
    awaitingExport: [] as ExportRow[], awaitingExportTotal: { count: '0', amount: '$0.00' },
  },
  noErrors: {
    files: { imported: 16, exported: 16, unprocessed: 0 },
    transactions: { imported: '125,543', exported: '125,543', errors: 0, unprocessed: '0' },
    totals: { imported: '303,790,454.15', exported: '303,790,454.15', errors: '0.00', diff: '0.00' },
    unprocessedFiles: [] as FileRow[], unprocessedFilesTotal: { count: '0', amount: '$0.00' },
    processedFiles: [
      { key: '1', fileType: 'Direct Credit', count: 631, amount: '$54,333,34.34' },
      { key: '2', fileType: 'BPAY - Returns', count: 500, amount: '$12,456.78' },
      { key: '3', fileType: 'Direct Debit', count: 1234, amount: '$7,654.32' },
    ] as FileRow[],
    processedFilesTotal: { count: '2,365', amount: '$74,444.44' },
    unallocated: [] as ErrorRow[], unallocatedTotal: { count: '0', amount: '$0.00' },
    completedExports: [
      { key: '1', destination: 'RECOUPS Client', count: 2365, amount: '$74,444.44' },
    ] as ExportRow[],
    completedExportsTotal: { count: '2,365', amount: '$74,444.44' },
    awaitingExport: [] as ExportRow[], awaitingExportTotal: { count: '0', amount: '$0.00' },
  },
  withErrors: {
    files: { imported: 16, exported: 8, unprocessed: 8 },
    transactions: { imported: '125,543', exported: '62,000', errors: 543, unprocessed: '63,000' },
    totals: { imported: '303,790,454.15', exported: '150,000,000.00', errors: '3,450,000.00', diff: '150,340,454.15' },
    unprocessedFiles: [
      { key: '1', fileType: 'Service NSW', count: 3200, amount: '$45,000,000.00' },
      { key: '2', fileType: 'Australia Post', count: 8500, amount: '$62,000,000.00' },
      { key: '3', fileType: 'BPAY - Returns', count: 1200, amount: '$5,340,454.15' },
    ] as FileRow[],
    unprocessedFilesTotal: { count: '12,900', amount: '$112,340,454.15' },
    processedFiles: [
      { key: '1', fileType: 'Direct Credit', count: 631, amount: '$54,333,34.34' },
      { key: '2', fileType: 'Direct Debit', count: 1234, amount: '$7,654.32' },
      { key: '3', fileType: 'Web Credit Card - Returns', count: 4567, amount: '$8,392,234.92' },
    ] as FileRow[],
    processedFilesTotal: { count: '6,432', amount: '$62,733,223.58' },
    unallocated: [
      { key: '1', errorType: 'Carried Over Errors', count: 312, amount: '$2,100,000.00' },
      { key: '2', errorType: 'Errors Today', count: 231, amount: '$1,350,000.00' },
    ] as ErrorRow[],
    unallocatedTotal: { count: '543', amount: '$3,450,000.00' },
    completedExports: [
      { key: '1', destination: 'RECOUPS Client', count: 5000, amount: '$120,000,000.00' },
      { key: '2', destination: 'RECOUPS Suspense', count: 1432, amount: '$30,000,000.00' },
    ] as ExportRow[],
    completedExportsTotal: { count: '6,432', amount: '$150,000,000.00' },
    awaitingExport: [
      { key: '1', destination: 'RECOUPS Client', count: 8000, amount: '$80,000,000.00' },
      { key: '2', destination: 'RECOUPS Unclassified', count: 4900, amount: '$32,340,454.15' },
    ] as ExportRow[],
    awaitingExportTotal: { count: '12,900', amount: '$112,340,454.15' },
  },
};

/* ── File type columns ── */
const fileTypeCols = [
  { title: 'File type', dataIndex: 'fileType' },
  { title: 'Count', dataIndex: 'count', align: 'right' as const },
  { title: 'Amount', dataIndex: 'amount', align: 'right' as const },
];
const errorCols = [
  { title: 'Error Type', dataIndex: 'errorType' },
  { title: 'Count', dataIndex: 'count', align: 'right' as const },
  { title: 'Amount', dataIndex: 'amount', align: 'right' as const },
];
const exportCols = [
  { title: 'Destination', dataIndex: 'destination' },
  { title: 'Count', dataIndex: 'count', align: 'right' as const },
  { title: 'Amount', dataIndex: 'amount', align: 'right' as const },
];

/* ── Page component ── */
function StatusSummaryPage({ variant = 'default' }: { variant?: keyof typeof data }) {
  const [collapsed, setCollapsed] = useState(false);
  const d = data[variant];
  const hasErrors = d.transactions.errors > 0;
  const isEmpty = d.files.imported === 0;

  return (
    <NswLayout style={{ minHeight: '100vh' }}>
      <div style={{ background: nswTokens.brand.dark, padding: '8px 16px' }}>
        <NswText style={{ color: nswTokens.grey.white, fontSize: 12, lineHeight: '18px' }}>A NSW Government website</NswText>
      </div>
      <NswLayout.Header style={{ background: nswTokens.grey.white, borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', height: 48, padding: '0 16px', lineHeight: '48px' }}>
        <img src={nswLogo} alt="NSW Government" style={{ height: 22, marginRight: 8 }} />
        <NswText strong style={{ fontSize: 16, color: nswTokens.brand.dark, whiteSpace: 'nowrap', marginRight: nswTokens.spacing.lg }}>Payment Integrator</NswText>
        <div style={{ flex: 1 }} />
        <NswText type="secondary" style={{ marginRight: nswTokens.spacing.lg, fontSize: 14 }}>Status as 13:06 25/02/2026</NswText>
        <NswText style={{ cursor: 'pointer', fontSize: 14 }}>Logout</NswText>
      </NswLayout.Header>
      <NswLayout>
        <NswLayout.Sider aria-label="Main navigation" collapsible collapsed={collapsed} onCollapse={setCollapsed} width={240} collapsedWidth={48} theme="light"
          trigger={<div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', padding: collapsed ? 0 : '0 16px', height: 40, borderTop: '1px solid #f0f0f0', cursor: 'pointer' }}>{collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}</div>}
          style={{ background: nswTokens.grey.white, borderRight: '1px solid #f0f0f0', overflow: 'auto' }}>
          <ConfigProvider theme={siderTheme}>
            <NswMenu aria-label="Main navigation" mode="inline" selectedKeys={['status']} defaultOpenKeys={collapsed ? [] : ['operations', 'reconciliation', 'reports', 'system']} items={sideMenuItems} inlineCollapsed={collapsed} style={{ border: 'none' }} onClick={({ key }) => nav(key)} />
          </ConfigProvider>
        </NswLayout.Sider>
        <NswLayout style={{ background: '#F5F5F5' }}>
          <div style={{ background: nswTokens.grey.white, padding: '16px 24px' }}>
            <NswBreadcrumb showHome={false} items={[
              { title: <NswText type="secondary">Payment integrator</NswText> },
              { title: <NswText>Status</NswText> },
            ]} style={{ marginBottom: nswTokens.spacing.sm }} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <NswTitle level={4} style={{ margin: 0 }}>Status</NswTitle>
              <NswBadge status="success" text={<NswText style={{ fontSize: 14 }}>Pipeline health</NswText>} />
            </div>
          </div>
          <NswLayout.Content style={{ padding: nswTokens.spacing.lg, overflow: 'auto' }}>
            {/* Section title */}

            {/* 3 summary cards */}
            <Row gutter={[nswTokens.spacing.md, nswTokens.spacing.md]} style={{ marginBottom: nswTokens.spacing.xl }}>
              <Col xs={24} lg={8}>
                <SummaryStatCard title="Files" rows={[
                  { label: 'Imported', value: d.files.imported },
                  { label: 'Exported', value: d.files.exported },
                  ...(d.files.unprocessed > 0 ? [{ label: 'Unprocessed', value: d.files.unprocessed, badge: true }] : [{ label: 'Unprocessed', value: 0 }]),
                ]} />
              </Col>
              <Col xs={24} lg={8}>
                <SummaryStatCard title="Transactions" rows={[
                  { label: 'Imported', value: d.transactions.imported },
                  { label: 'Exported', value: d.transactions.exported },
                  ...(hasErrors ? [{ label: 'Errors', value: d.transactions.errors, badge: true }] : [{ label: 'Errors', value: 0 }]),
                  { label: 'Unprocessed', value: d.transactions.unprocessed },
                ]} />
              </Col>
              <Col xs={24} lg={8}>
                <SummaryStatCard title="Totals ($)" rows={[
                  { label: 'Imported', value: d.totals.imported },
                  { label: 'Exported', value: d.totals.exported },
                  { label: 'Errors', value: d.totals.errors, color: hasErrors ? nswTokens.status.error : undefined },
                  { label: 'Diff', value: d.totals.diff, color: '#008A07' },
                ]} />
              </Col>
            </Row>

            {/* Section title */}

            {isEmpty ? (
              <NswCard style={cardStyle}>
                <NswEmpty description="No imports have occurred yet" />
              </NswCard>
            ) : (
              <NswCard style={cardStyle}>
                {d.unprocessedFiles.length > 0 && (
                  <DetailTableSection title="Unprocessed files" columns={fileTypeCols} dataSource={d.unprocessedFiles} totalRow={{ fileType: 'Total', count: d.unprocessedFilesTotal.count, amount: d.unprocessedFilesTotal.amount }} />
                )}
                {d.processedFiles.length > 0 && (
                  <DetailTableSection title="Processed files" columns={fileTypeCols} dataSource={d.processedFiles} totalRow={{ fileType: 'Total', count: d.processedFilesTotal.count, amount: d.processedFilesTotal.amount }} />
                )}
                {d.unallocated.length > 0 && (
                  <DetailTableSection title="Unallocated transactions" columns={errorCols} dataSource={d.unallocated} totalRow={{ errorType: 'Total', count: d.unallocatedTotal.count, amount: d.unallocatedTotal.amount }} />
                )}
                {d.completedExports.length > 0 && (
                  <DetailTableSection title="Completed exports" columns={exportCols} dataSource={d.completedExports} totalRow={{ destination: 'Total', count: d.completedExportsTotal.count, amount: d.completedExportsTotal.amount }} />
                )}
                {d.awaitingExport.length > 0 && (
                  <DetailTableSection title="Awaiting export" columns={exportCols} dataSource={d.awaitingExport} totalRow={{ destination: 'Total', count: d.awaitingExportTotal.count, amount: d.awaitingExportTotal.amount }} />
                )}
              </NswCard>
            )}
          </NswLayout.Content>
        </NswLayout>
      </NswLayout>
    </NswLayout>
  );
}

const meta: Meta = {
  title: 'Payment Integrator Demo/Status Summary',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const Default: StoryObj = { render: () => <StatusSummaryPage variant="default" /> };
export const Empty: StoryObj = { name: 'Empty (No Imports)', render: () => <StatusSummaryPage variant="empty" /> };
export const NoErrors: StoryObj = { name: 'No Errors', render: () => <StatusSummaryPage variant="noErrors" /> };
export const WithErrors: StoryObj = { name: 'With Errors', render: () => <StatusSummaryPage variant="withErrors" /> };

/* ── Ideation A: Descriptions-based layout — static key-value pairs in cards ── */
function DetailDescCard({ title, items }: { title: string; items: { label: string; count: string | number; amount: string }[] }) {
  const total = items.find((i) => i.label === 'Total');
  const rows = items.filter((i) => i.label !== 'Total');
  return (
    <NswCard style={cardStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: nswTokens.spacing.md }}>
        <NswText strong style={{ fontSize: 16 }}>{title}</NswText>
        {total && <NswText type="secondary" style={{ fontSize: 13 }}>{total.count} items &middot; {total.amount}</NswText>}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '0', borderTop: '1px solid #f0f0f0' }}>
        {rows.map((r) => (
          <div key={r.label} style={{ display: 'contents' }}>
            <div style={{ padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}><NswText style={{ fontSize: 14 }}>{r.label}</NswText></div>
            <div style={{ padding: '10px 16px', borderBottom: '1px solid #f0f0f0', textAlign: 'right' }}><NswText style={{ fontSize: 14 }}>{r.count}</NswText></div>
            <div style={{ padding: '10px 0', borderBottom: '1px solid #f0f0f0', textAlign: 'right', minWidth: 120 }}><NswText style={{ fontSize: 14 }}>{r.amount}</NswText></div>
          </div>
        ))}
      </div>
    </NswCard>
  );
}

function IdeationA() {
  const [collapsed, setCollapsed] = useState(false);
  const d = data.default;
  return (
    <NswLayout style={{ minHeight: '100vh' }}>
      <div style={{ background: nswTokens.brand.dark, padding: '8px 16px' }}>
        <NswText style={{ color: nswTokens.grey.white, fontSize: 12, lineHeight: '18px' }}>A NSW Government website</NswText>
      </div>
      <NswLayout.Header style={{ background: nswTokens.grey.white, borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', height: 48, padding: '0 16px', lineHeight: '48px' }}>
        <img src={nswLogo} alt="NSW Government" style={{ height: 22, marginRight: 8 }} />
        <NswText strong style={{ fontSize: 16, color: nswTokens.brand.dark, whiteSpace: 'nowrap', marginRight: nswTokens.spacing.lg }}>Payment Integrator</NswText>
        <div style={{ flex: 1 }} />
        <NswText type="secondary" style={{ marginRight: nswTokens.spacing.lg, fontSize: 14 }}>Status as 13:06 25/02/2026</NswText>
        <NswText style={{ cursor: 'pointer', fontSize: 14 }}>Logout</NswText>
      </NswLayout.Header>
      <NswLayout>
        <NswLayout.Sider aria-label="Main navigation" collapsible collapsed={collapsed} onCollapse={setCollapsed} width={240} collapsedWidth={48} theme="light"
          trigger={<div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', padding: collapsed ? 0 : '0 16px', height: 40, borderTop: '1px solid #f0f0f0', cursor: 'pointer' }}>{collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}</div>}
          style={{ background: nswTokens.grey.white, borderRight: '1px solid #f0f0f0', overflow: 'auto' }}>
          <ConfigProvider theme={siderTheme}>
            <NswMenu aria-label="Main navigation" mode="inline" selectedKeys={['status']} defaultOpenKeys={collapsed ? [] : ['operations', 'reconciliation', 'reports', 'system']} items={sideMenuItems} inlineCollapsed={collapsed} style={{ border: 'none' }} onClick={({ key }) => nav(key)} />
          </ConfigProvider>
        </NswLayout.Sider>
        <NswLayout style={{ background: '#F5F5F5' }}>
          <div style={{ background: nswTokens.grey.white, padding: '16px 24px' }}>
            <NswBreadcrumb showHome={false} items={[
              { title: <NswText type="secondary">Payment integrator</NswText> },
              { title: <NswText>Status</NswText> },
            ]} style={{ marginBottom: nswTokens.spacing.sm }} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <NswTitle level={4} style={{ margin: 0 }}>Status</NswTitle>
              <NswBadge status="success" text={<NswText style={{ fontSize: 14 }}>Pipeline health</NswText>} />
            </div>
          </div>
          <NswLayout.Content style={{ padding: nswTokens.spacing.lg, overflow: 'auto' }}>
            <Row gutter={[nswTokens.spacing.md, nswTokens.spacing.md]} style={{ marginBottom: nswTokens.spacing.xl }}>
              <Col xs={24} lg={8}><SummaryStatCard title="Files" rows={[{ label: 'Imported', value: d.files.imported }, { label: 'Exported', value: d.files.exported }, { label: 'Unprocessed', value: d.files.unprocessed, badge: d.files.unprocessed > 0 }]} /></Col>
              <Col xs={24} lg={8}><SummaryStatCard title="Transactions" rows={[{ label: 'Imported', value: d.transactions.imported }, { label: 'Exported', value: d.transactions.exported }, { label: 'Errors', value: d.transactions.errors, badge: d.transactions.errors > 0 }, { label: 'Unprocessed', value: d.transactions.unprocessed }]} /></Col>
              <Col xs={24} lg={8}><SummaryStatCard title="Totals ($)" rows={[{ label: 'Imported', value: d.totals.imported }, { label: 'Exported', value: d.totals.exported }, { label: 'Errors', value: d.totals.errors, color: nswTokens.status.error }, { label: 'Diff', value: d.totals.diff, color: '#008A07' }]} /></Col>
            </Row>

            <Row gutter={[nswTokens.spacing.md, nswTokens.spacing.md]}>
              <Col xs={24} xl={12}>
                <DetailDescCard title="Unprocessed files" items={[...d.unprocessedFiles.map((r) => ({ label: r.fileType, count: r.count, amount: r.amount })), { label: 'Total', count: d.unprocessedFilesTotal.count, amount: d.unprocessedFilesTotal.amount }]} />
              </Col>
              <Col xs={24} xl={12}>
                <DetailDescCard title="Processed files" items={[...d.processedFiles.map((r) => ({ label: r.fileType, count: r.count, amount: r.amount })), { label: 'Total', count: d.processedFilesTotal.count, amount: d.processedFilesTotal.amount }]} />
              </Col>
              <Col xs={24} xl={12}>
                <DetailDescCard title="Unallocated transactions" items={[...d.unallocated.map((r) => ({ label: r.errorType, count: r.count, amount: r.amount })), { label: 'Total', count: d.unallocatedTotal.count, amount: d.unallocatedTotal.amount }]} />
              </Col>
              <Col xs={24} xl={12}>
                <DetailDescCard title="Completed exports" items={[...d.completedExports.map((r) => ({ label: r.destination, count: r.count, amount: r.amount })), { label: 'Total', count: d.completedExportsTotal.count, amount: d.completedExportsTotal.amount }]} />
              </Col>
              <Col xs={24}>
                <DetailDescCard title="Awaiting export" items={[...d.awaitingExport.map((r) => ({ label: r.destination, count: r.count, amount: r.amount })), { label: 'Total', count: d.awaitingExportTotal.count, amount: d.awaitingExportTotal.amount }]} />
              </Col>
            </Row>
          </NswLayout.Content>
        </NswLayout>
      </NswLayout>
    </NswLayout>
  );
}

export const IdeationTwoCol: StoryObj = { name: 'Ideation: 2-Column Cards', render: () => <IdeationA /> };

/* ── Ideation B: Single card with sectioned data grids ── */
function SectionGrid({ title, headers, rows, totalRow }: {
  title: string;
  headers: string[];
  rows: { cells: (string | number)[] }[];
  totalRow?: (string | number)[];
}) {
  return (
    <div style={{ marginBottom: nswTokens.spacing.lg }}>
      <NswText strong style={{ fontSize: 14, display: 'block', marginBottom: nswTokens.spacing.sm, color: nswTokens.grey['01'] }}>{title}</NswText>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr ' + headers.slice(1).map(() => 'auto').join(' '), gap: 0 }}>
        {headers.map((h, i) => (
          <div key={h} style={{ padding: '8px 0', borderBottom: '2px solid ' + nswTokens.grey['03'], textAlign: i > 0 ? 'right' : 'left', paddingLeft: i > 0 ? nswTokens.spacing.xl : 0 }}>
            <NswText strong style={{ fontSize: 13, color: nswTokens.grey['02'] }}>{h}</NswText>
          </div>
        ))}
        {rows.map((row, ri) => row.cells.map((cell, ci) => (
          <div key={ri + '-' + ci} style={{ padding: '8px 0', borderBottom: '1px solid #f0f0f0', textAlign: ci > 0 ? 'right' : 'left', paddingLeft: ci > 0 ? nswTokens.spacing.xl : 0 }}>
            <NswText style={{ fontSize: 14 }}>{cell}</NswText>
          </div>
        )))}
        {totalRow && totalRow.map((cell, ci) => (
          <div key={'t' + ci} style={{ padding: '10px 0', textAlign: ci > 0 ? 'right' : 'left', paddingLeft: ci > 0 ? nswTokens.spacing.xl : 0, borderTop: '1px solid ' + nswTokens.grey['03'] }}>
            <NswText strong style={{ fontSize: 14 }}>{cell}</NswText>
          </div>
        ))}
      </div>
    </div>
  );
}


/* ── Ideation B: Single card with status-dot tables (per Figma 1997:36679) ── */
function StatusDot({ color }: { color: string }) {
  return <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', backgroundColor: color, marginRight: 8 }} />;
}

const dotColors: Record<string, string> = {
  Imported: nswTokens.status.warning,
  Exported: nswTokens.status.success,
  Unprocessed: nswTokens.status.error,
  Error: nswTokens.status.error,
  Pending: nswTokens.grey['02'],
};

function StatusTable({ title, headers, rows, totalRow }: {
  title: string;
  headers: string[];
  rows: { cells: (string | number)[]; status?: string }[];
  totalRow?: (string | number)[];
}) {
  const cols = '1fr ' + headers.slice(1).map(() => 'auto').join(' ');
  return (
    <div style={{ marginBottom: nswTokens.spacing.xl }}>
      <NswText strong style={{ fontSize: 14, display: 'block', marginBottom: nswTokens.spacing.md, color: nswTokens.grey['01'] }}>{title}</NswText>
      <div style={{ display: 'grid', gridTemplateColumns: cols, borderBottom: '2px solid ' + nswTokens.grey['03'] }}>
        {headers.map((h, i) => (
          <div key={h} style={{ padding: '12px 0', textAlign: i > 0 ? 'right' : 'left', paddingLeft: i > 0 ? nswTokens.spacing.xxl : 0 }}>
            <NswText strong style={{ fontSize: 14, color: nswTokens.grey['01'] }}>{h}</NswText>
          </div>
        ))}
      </div>
      {rows.map((row, ri) => (
        <div key={ri} style={{ display: 'grid', gridTemplateColumns: cols, borderBottom: '1px solid #f0f0f0', alignItems: 'center' }}>
          {row.cells.map((cell, ci) => {
            const isStatus = headers[ci] === 'Status';
            return (
              <div key={ci} style={{ padding: '14px 0', textAlign: ci > 0 ? 'right' : 'left', paddingLeft: ci > 0 ? nswTokens.spacing.xxl : 0 }}>
                {isStatus ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                    <StatusDot color={dotColors[String(cell)] || nswTokens.grey['02']} />
                    <NswText style={{ fontSize: 14 }}>{cell}</NswText>
                  </span>
                ) : (
                  <NswText style={{ fontSize: 14 }}>{cell}</NswText>
                )}
              </div>
            );
          })}
        </div>
      ))}
      {totalRow && (
        <div style={{ display: 'grid', gridTemplateColumns: cols, borderTop: '2px solid ' + nswTokens.grey['03'], paddingTop: 2 }}>
          {totalRow.map((cell, ci) => (
            <div key={ci} style={{ padding: '14px 0', textAlign: ci > 0 ? 'right' : 'left', paddingLeft: ci > 0 ? nswTokens.spacing.xxl : 0 }}>
              <NswText strong style={{ fontSize: 14 }}>{cell}</NswText>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}




function IdeationB() {
  const [collapsed, setCollapsed] = useState(false);
  const d = data.default;

  const sectionTitle = (text: string) => (
    <NswText strong style={{ fontSize: 14, display: 'block', margin: nswTokens.spacing.lg + 'px 0 ' + nswTokens.spacing.sm + 'px' }}>{text}</NswText>
  );

  const fileTypeCols = [
    { title: 'File type', dataIndex: 'fileType' },
    { title: 'Count', dataIndex: 'count', align: 'right' as const, width: 120 },
    { title: 'Amount', dataIndex: 'amount', align: 'right' as const, width: 160 },
  ];
  const errorCols = [
    { title: 'Error Type', dataIndex: 'errorType' },
    { title: 'Count', dataIndex: 'count', align: 'right' as const, width: 120 },
    { title: 'Amount', dataIndex: 'amount', align: 'right' as const, width: 160 },
  ];
  const exportCols = [
    { title: 'Destination', dataIndex: 'destination' },
    { title: 'Count', dataIndex: 'count', align: 'right' as const, width: 120 },
    { title: 'Amount', dataIndex: 'amount', align: 'right' as const, width: 160 },
  ];

  return (
    <NswLayout style={{ minHeight: '100vh' }}>
      <div style={{ background: nswTokens.brand.dark, padding: '8px 16px' }}>
        <NswText style={{ color: nswTokens.grey.white, fontSize: 12, lineHeight: '18px' }}>A NSW Government website</NswText>
      </div>
      <NswLayout.Header style={{ background: nswTokens.grey.white, borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', height: 48, padding: '0 16px', lineHeight: '48px' }}>
        <img src={nswLogo} alt="NSW Government" style={{ height: 22, marginRight: 8 }} />
        <NswText strong style={{ fontSize: 16, color: nswTokens.brand.dark, whiteSpace: 'nowrap', marginRight: nswTokens.spacing.lg }}>Payment Integrator</NswText>
        <div style={{ flex: 1 }} />
        <NswText type="secondary" style={{ marginRight: nswTokens.spacing.lg, fontSize: 14 }}>Status as 13:06 25/02/2026</NswText>
        <NswText style={{ cursor: 'pointer', fontSize: 14 }}>Logout</NswText>
      </NswLayout.Header>
      <NswLayout>
        <NswLayout.Sider aria-label="Main navigation" collapsible collapsed={collapsed} onCollapse={setCollapsed} width={240} collapsedWidth={48} theme="light"
          trigger={<div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', padding: collapsed ? 0 : '0 16px', height: 40, borderTop: '1px solid #f0f0f0', cursor: 'pointer' }}>{collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}</div>}
          style={{ background: nswTokens.grey.white, borderRight: '1px solid #f0f0f0', overflow: 'auto' }}>
          <ConfigProvider theme={siderTheme}>
            <NswMenu aria-label="Main navigation" mode="inline" selectedKeys={['status']} defaultOpenKeys={collapsed ? [] : ['operations', 'reconciliation', 'reports', 'system']} items={sideMenuItems} inlineCollapsed={collapsed} style={{ border: 'none' }} onClick={({ key }) => nav(key)} />
          </ConfigProvider>
        </NswLayout.Sider>
        <NswLayout style={{ background: '#F5F5F5' }}>
          <div style={{ background: nswTokens.grey.white, padding: '16px 24px' }}>
            <NswBreadcrumb showHome={false} items={[
              { title: <NswText type="secondary">Payment integrator</NswText> },
              { title: <NswText>Status</NswText> },
            ]} style={{ marginBottom: nswTokens.spacing.sm }} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <NswTitle level={4} style={{ margin: 0 }}>Status</NswTitle>
              <NswBadge status="success" text={<NswText style={{ fontSize: 14 }}>Pipeline health</NswText>} />
            </div>
          </div>
          <NswLayout.Content style={{ padding: nswTokens.spacing.lg, overflow: 'auto' }}>
            <Row gutter={[nswTokens.spacing.md, nswTokens.spacing.md]} style={{ marginBottom: nswTokens.spacing.lg }}>
              <Col xs={24} lg={8}><SummaryStatCard title="Files" rows={[{ label: 'Imported', value: d.files.imported }, { label: 'Exported', value: d.files.exported }, { label: 'Unprocessed', value: d.files.unprocessed, badge: d.files.unprocessed > 0 }]} /></Col>
              <Col xs={24} lg={8}><SummaryStatCard title="Transactions" rows={[{ label: 'Imported', value: d.transactions.imported }, { label: 'Exported', value: d.transactions.exported }, { label: 'Errors', value: d.transactions.errors, badge: d.transactions.errors > 0 }, { label: 'Unprocessed', value: d.transactions.unprocessed }]} /></Col>
              <Col xs={24} lg={8}><SummaryStatCard title="Totals ($)" rows={[{ label: 'Imported', value: d.totals.imported }, { label: 'Exported', value: d.totals.exported }, { label: 'Errors', value: d.totals.errors, color: nswTokens.status.error }, { label: 'Diff', value: d.totals.diff, color: '#008A07' }]} /></Col>
            </Row>
            <NswCard style={cardStyle}>
              <DetailTableSection title="Unprocessed files" columns={fileTypeCols} dataSource={d.unprocessedFiles} totalRow={{ fileType: 'Total', count: d.unprocessedFilesTotal.count, amount: d.unprocessedFilesTotal.amount }} />
              <DetailTableSection title="Processed files" columns={fileTypeCols} dataSource={d.processedFiles} totalRow={{ fileType: 'Total', count: d.processedFilesTotal.count, amount: d.processedFilesTotal.amount }} />
              <DetailTableSection title="Unallocated transactions" columns={errorCols} dataSource={d.unallocated} totalRow={{ errorType: 'Total', count: d.unallocatedTotal.count, amount: d.unallocatedTotal.amount }} />
              <DetailTableSection title="Completed exports" columns={exportCols} dataSource={d.completedExports} totalRow={{ destination: 'Total', count: d.completedExportsTotal.count, amount: d.completedExportsTotal.amount }} />
              <DetailTableSection title="Awaiting export" columns={exportCols} dataSource={d.awaitingExport} totalRow={{ destination: 'Total', count: d.awaitingExportTotal.count, amount: d.awaitingExportTotal.amount }} />
            </NswCard>
          </NswLayout.Content>
        </NswLayout>
      </NswLayout>
    </NswLayout>
  );
}

export const IdeationSingleCard: StoryObj = { name: 'Ideation: Single Card', render: () => <IdeationB /> };


/* ── Ideation C: Pure Ant Design Descriptions bordered ── */
