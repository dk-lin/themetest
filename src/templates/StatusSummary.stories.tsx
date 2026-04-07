import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ConfigProvider, Row, Col } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import { NswLayout } from '../components/NswLayout';
import { NswMenu } from '../components/NswMenu';
import { NswBreadcrumb } from '../components/NswBreadcrumb';
import { NswTable } from '../components/NswTable';
import { NswCard } from '../components/NswCard';
import { NswBadge } from '../components/NswBadge';
import { NswStatistic } from '../components/NswStatistic';
import { NswTitle, NswText } from '../components/NswTypography';
import { nswTokens } from '../theme';
import nswLogo from '../assets/nsw-government-logo.png';

/* ── Storybook cross-navigation ── */
const storyRoutes: Record<string, string> = {
  status: 'payment-integrator-demo-status-summary--default',
  transactions: 'payment-integrator-demo-transaction-list--default',
};
const navigateToStory = (key: string) => {
  const storyId = storyRoutes[key];
  if (storyId && window.top) {
    window.top.location.href = window.top.location.pathname + '?path=/story/' + storyId;
  }
};

/* ── Sidebar menu items per Figma ── */
const sideMenuItems = [
  { key: 'status', label: 'Status' },
  {
    key: 'operations',
    label: 'Operations',
    children: [
      { key: 'error-resolution', label: 'Error resolution' },
      { key: 'file-management', label: 'File management' },
      { key: 'suspense-management', label: 'Suspense management' },
    ],
  },
  { key: 'search', label: 'Search' },
  {
    key: 'reconciliation',
    label: 'Reconciliation',
    children: [
      { key: 'import-reconciliation', label: 'Import reconciliation' },
      { key: 'bank-reconciliation', label: 'Bank reconciliation' },
    ],
  },
  {
    key: 'reports',
    label: 'Reports',
    children: [
      { key: 'transactions', label: 'Transactions' },
      { key: 'payment-channels', label: 'Payment channels' },
      { key: 'client', label: 'Client' },
      { key: 'reversals', label: 'Reversals' },
    ],
  },
  {
    key: 'system',
    label: 'System',
    children: [
      { key: 'summary', label: 'Summary' },
      { key: 'actions', label: 'Actions' },
      { key: 'audit', label: 'Audit' },
    ],
  },
];

/* ── Table data ── */
type ImportRow = { key: string; channel: string; count: number; amount: string };
type ExportRow = { key: string; destination: string; count: number; amount: string };
type ErrorRow = { key: string; errorType: string; count: number; amount: string };

const totalImportsData: ImportRow[] = [
  { key: '1', channel: 'Direct Credit', count: 631, amount: '$54,333,34.34' },
  { key: '2', channel: 'BPAY - Returns', count: 0, amount: '$12,456.78' },
  { key: '3', channel: 'BPAY - Invoices', count: 342, amount: '$9,876.54' },
  { key: '4', channel: 'Direct Debit', count: 1234, amount: '$7,654.32' },
  { key: '5', channel: 'Web Credit Card - Returns', count: 4567, amount: '$8,392,234.92' },
  { key: '6', channel: 'Web Credit Card - Invoices', count: 987, amount: '$9,283,475.83' },
  { key: '7', channel: 'Service NSW', count: 10, amount: '$1,578,392.00' },
  { key: '8', channel: 'Australia Post', count: 4999, amount: '$2,689,467.12' },
];
const totalImportsTotal = { count: '8,384', amount: '$3,790,586.23' };

const awaitingExportData: ExportRow[] = [
  { key: '1', destination: 'RECOUPS Client', count: 631, amount: '$54,333,34.34' },
  { key: '2', destination: 'RECOUPS Client', count: 0, amount: '$12,456.78' },
  { key: '3', destination: 'RECOUPS Unclassified', count: 342, amount: '$9,876.54' },
  { key: '4', destination: 'Transfers', count: 1234, amount: '$7,654.32' },
];
const awaitingExportTotal = { count: '8,384', amount: '$3,790,586.23' };

const unallocatedData: ErrorRow[] = [
  { key: '1', errorType: 'Carried Over Errors', count: 1567, amount: '$6,023,819.56' },
  { key: '2', errorType: 'Errors Today', count: 2890, amount: '$7,134,920.67' },
];
const unallocatedTotal = { count: '1789', amount: '$1,245,678.90' };

const completedExportsData: ExportRow[] = [
  { key: '1', destination: 'RECOUPS Client', count: 1323, amount: '$2,356,789.01' },
  { key: '2', destination: 'RECOUPS Suspense', count: 1890, amount: '$3,467,890.12' },
];
const completedExportsTotal = { count: '4,323', amount: '$4,578,901.23' };


/* ── Summary detail card with embedded table ── */
function SummaryCard({
  title,
  columns,
  dataSource,
  totalRow,
}: {
  title: string;
  columns: { title: string; dataIndex: string; align?: 'left' | 'right' }[];
  dataSource: Record<string, any>[];
  totalRow: Record<string, string>;
}) {
  const antColumns = columns.map((col) => ({
    ...col,
    align: col.align as any,
  }));

  return (
    <NswCard title={<NswTitle level={5} style={{ margin: 0 }}>{title}</NswTitle>}>
      <NswTable
        dataSource={dataSource}
        columns={antColumns}
        pagination={false}
        size="small"
        rowKey="key"
        summary={() => (
          <NswTable.Summary fixed>
            <NswTable.Summary.Row>
              {columns.map((col, i) => (
                <NswTable.Summary.Cell key={col.dataIndex} index={i} align={col.align as any}>
                  <NswText strong>{totalRow[col.dataIndex] ?? ''}</NswText>
                </NswTable.Summary.Cell>
              ))}
            </NswTable.Summary.Row>
          </NswTable.Summary>
        )}
      />
    </NswCard>
  );
}


/* ── Sider menu theme ── */
const siderMenuTheme = {
  components: {
    Menu: {
      itemColor: 'rgba(0,0,0,0.85)',
      itemHoverColor: nswTokens.brand.dark,
      itemHoverBg: nswTokens.grey.offWhite,
      itemSelectedColor: nswTokens.brand.dark,
      itemSelectedBg: nswTokens.brand.light,
      itemBg: 'transparent',
      subMenuItemBg: 'transparent',
      fontSize: 14,
      itemHeight: 40,
    },
  },
};

/* ── Main Page Component ── */
const StatusSummaryPage = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <NswLayout style={{ minHeight: '100vh' }}>
      {/* NSW Government masthead banner */}
      <div style={{
        background: nswTokens.brand.dark,
        padding: '8px 16px',
      }}>
        <NswText style={{ color: nswTokens.grey.white, fontSize: 12, lineHeight: '18px' }}>
          A NSW Government website
        </NswText>
      </div>

      {/* Light header bar */}
      <NswLayout.Header
        style={{
          background: nswTokens.grey.white,
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          alignItems: 'center',
          height: 48,
          padding: '0 16px',
          lineHeight: '48px',
        }}
      >
        <img src={nswLogo} alt="NSW Government" style={{ height: 22, marginRight: 8 }} />
        <NswTitle level={5} style={{ color: nswTokens.brand.dark, margin: 0, whiteSpace: 'nowrap', marginRight: nswTokens.spacing.lg }}>
          Payment Integrator
        </NswTitle>
        <div style={{ flex: 1 }} />
        <NswText type="secondary" style={{ marginRight: nswTokens.spacing.lg }}>
          Status as 13:06 25/02/2026
        </NswText>
        <NswText style={{ cursor: 'pointer' }}>Logout</NswText>
      </NswLayout.Header>

      <NswLayout>
        {/* Collapsible sidebar */}
        <NswLayout.Sider
          aria-label="Main navigation"
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          width={240}
          collapsedWidth={48}
          theme="light"
          trigger={
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: collapsed ? 'center' : 'flex-start',
              padding: collapsed ? 0 : '0 16px',
              height: 40,
              borderTop: '1px solid #f0f0f0',
              cursor: 'pointer',
            }}>
              {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            </div>
          }
          style={{
            background: nswTokens.grey.white,
            borderRight: '1px solid #f0f0f0',
            overflow: 'auto',
          }}
        >
          <ConfigProvider theme={siderMenuTheme}>
            <NswMenu
              aria-label="Main navigation"
              mode="inline"
              selectedKeys={['status']}
              defaultOpenKeys={collapsed ? [] : ['operations', 'reconciliation', 'reports', 'system']}
              items={sideMenuItems}
              inlineCollapsed={collapsed}
              style={{ border: 'none' }}
              onClick={({ key }) => navigateToStory(key)}
            />
          </ConfigProvider>
        </NswLayout.Sider>

        {/* Content area */}
        <NswLayout style={{ background: '#e4e4e6' }}>
          {/* Page header */}
          <div style={{ background: nswTokens.grey.white, padding: '16px 24px' }}>
            <NswBreadcrumb
              showHome={false}
              items={[
                { title: <NswText type="secondary">Payment integrator</NswText> },
                { title: <NswText>Status</NswText> },
              ]}
              style={{ marginBottom: nswTokens.spacing.sm }}
            />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <NswTitle level={4} style={{ margin: 0 }}>Status</NswTitle>
              <NswBadge status="success" text={<NswText>Pipeline health</NswText>} />
            </div>
          </div>

          {/* Main scrollable content */}
          <NswLayout.Content style={{ padding: nswTokens.spacing.lg, overflow: 'auto' }}>
            {/* Real-time summary */}
            <NswTitle level={4} style={{ fontWeight: nswTokens.typography.weight.regular, marginTop: 0, marginBottom: nswTokens.spacing.md }}>
              Real-time summary
            </NswTitle>

            <Row gutter={[nswTokens.spacing.sm, nswTokens.spacing.sm]} style={{ marginBottom: nswTokens.spacing.lg }}>
              {([
                { title: 'Files imported', value: '14 of 14' },
                { title: 'Transactions', value: '15,000' },
                { title: 'Exported', value: '0' },
                { title: 'Awaiting export', value: '15,000' },
                { title: 'Unallocated tx', value: '0', highlight: true },
                { title: 'Import total ($)', value: '$3,790,586.23' },
              ] as const).map((stat) => (
                <Col key={stat.title} xs={12} sm={8} xl={4}>
                  <NswCard size="small" style={{ height: '100%' }}>
                    <NswStatistic
                      title={<NswText type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>{stat.title}</NswText>}
                      value={stat.value}
                      valueStyle={{
                        fontSize: nswTokens.typography.size.md,
                        fontWeight: nswTokens.typography.weight.bold,
                        color: ('highlight' in stat && stat.highlight) ? nswTokens.status.error : nswTokens.grey['01'],
                      }}
                    />
                  </NswCard>
                </Col>
              ))}
            </Row>

            {/* Summary details */}
            <NswTitle level={4} style={{ fontWeight: nswTokens.typography.weight.regular, marginTop: 0, marginBottom: nswTokens.spacing.sm }}>
              Summary details
            </NswTitle>

            <Row gutter={[0, nswTokens.spacing.sm]}>
              <Col span={24}>
                <SummaryCard
                  title="Total imports"
                  columns={[
                    { title: 'Channel', dataIndex: 'channel' },
                    { title: 'Count', dataIndex: 'count', align: 'right' },
                    { title: 'Amount', dataIndex: 'amount', align: 'right' },
                  ]}
                  dataSource={totalImportsData}
                  totalRow={{ channel: 'Total', count: totalImportsTotal.count, amount: totalImportsTotal.amount }}
                />
              </Col>
              <Col span={24}>
                <SummaryCard
                  title="Awaiting export"
                  columns={[
                    { title: 'Destination', dataIndex: 'destination' },
                    { title: 'Count', dataIndex: 'count', align: 'right' },
                    { title: 'Amount', dataIndex: 'amount', align: 'right' },
                  ]}
                  dataSource={awaitingExportData}
                  totalRow={{ destination: 'Total', count: awaitingExportTotal.count, amount: awaitingExportTotal.amount }}
                />
              </Col>
              <Col span={24}>
                <SummaryCard
                  title="Unallocated transactions"
                  columns={[
                    { title: 'Error Type', dataIndex: 'errorType' },
                    { title: 'Count', dataIndex: 'count', align: 'right' },
                    { title: 'Amount', dataIndex: 'amount', align: 'right' },
                  ]}
                  dataSource={unallocatedData}
                  totalRow={{ errorType: 'Total', count: unallocatedTotal.count, amount: unallocatedTotal.amount }}
                />
              </Col>
              <Col span={24}>
                <SummaryCard
                  title="Completed exports"
                  columns={[
                    { title: 'Destination', dataIndex: 'destination' },
                    { title: 'Count', dataIndex: 'count', align: 'right' },
                    { title: 'Amount', dataIndex: 'amount', align: 'right' },
                  ]}
                  dataSource={completedExportsData}
                  totalRow={{ destination: 'Total', count: completedExportsTotal.count, amount: completedExportsTotal.amount }}
                />
              </Col>
            </Row>
          </NswLayout.Content>
        </NswLayout>
      </NswLayout>
    </NswLayout>
  );
};

/* ── Storybook meta ── */
const meta: Meta = {
  title: 'Payment Integrator Demo/Status Summary',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;
export const Default: StoryObj = { render: () => <StatusSummaryPage /> };
