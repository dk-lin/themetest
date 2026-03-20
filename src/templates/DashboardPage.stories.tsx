import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { Row, Col, Card } from 'antd';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import type { ProColumns } from '../components/NswProTable';
import { NswProTable } from '../components/NswProTable';
import { NswStatistic } from '../components/NswStatistic';
import { NswTimeline } from '../components/NswTimeline';
import { StatusBadge } from '../components/StatusBadge';
import { nswTokens } from '../theme';
import { PageShell } from './PageShell';

type RecentItem = { id: string; reference: string; taxpayer: string; amount: number; status: 'Active' | 'Overdue' | 'Paid' };

const recentData: RecentItem[] = [
  { id: '1', reference: 'ASS-2026-001', taxpayer: 'Acme Holdings Pty Ltd', amount: 42500, status: 'Active' },
  { id: '2', reference: 'ASS-2026-002', taxpayer: 'Harbour Corp', amount: 18900, status: 'Overdue' },
  { id: '3', reference: 'ASS-2026-003', taxpayer: 'Metro Developments', amount: 67200, status: 'Paid' },
  { id: '4', reference: 'ASS-2026-004', taxpayer: 'Coastal Logistics', amount: 31000, status: 'Active' },
  { id: '5', reference: 'ASS-2026-005', taxpayer: 'Summit Finance Group', amount: 55800, status: 'Paid' },
];

const recentColumns: ProColumns<RecentItem>[] = [
  { title: 'Reference', dataIndex: 'reference', width: 160 },
  { title: 'Taxpayer', dataIndex: 'taxpayer', ellipsis: true },
  { title: 'Amount', dataIndex: 'amount', render: (_, r) => `$${r.amount.toLocaleString('en-AU')}` },
  { title: 'Status', dataIndex: 'status', render: (_, r) => {
    const map: Record<string, 'success' | 'error' | 'info'> = { Paid: 'success', Overdue: 'error', Active: 'info' };
    return <StatusBadge type={map[r.status]}>{r.status}</StatusBadge>;
  }},
];

const DashboardPage = () => (
  <PageShell selectedKey="dashboard-workplace" breadcrumbs={['Home', 'Dashboard', 'Workplace']} title="Dashboard">
    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
      <Col xs={24} sm={12} lg={6}><Card><NswStatistic title="Total Assessments" value={1284} /></Card></Col>
      <Col xs={24} sm={12} lg={6}><Card><NswStatistic title="Revenue Collected" value={2450000} prefix="$" precision={0} valueStyle={{ color: nswTokens.status.success }} suffix={<ArrowUpOutlined style={{ fontSize: 14 }} />} /></Card></Col>
      <Col xs={24} sm={12} lg={6}><Card><NswStatistic title="Overdue" value={47} valueStyle={{ color: nswTokens.status.error }} suffix={<ArrowDownOutlined style={{ fontSize: 14 }} />} /></Card></Col>
      <Col xs={24} sm={12} lg={6}><Card><NswStatistic title="Pending Review" value={128} valueStyle={{ color: nswTokens.status.warning }} /></Card></Col>
    </Row>
    <Row gutter={[24, 24]}>
      <Col xs={24} lg={16}>
        <NswProTable<RecentItem> columns={recentColumns} dataSource={recentData} rowKey="id" search={false} pagination={false} dateFormatter="string" headerTitle="Recent Assessments" toolBarRender={false} size="small" />
      </Col>
      <Col xs={24} lg={8}>
        <Card title="Recent Activity">
          <NswTimeline items={[
            { children: 'ASS-2026-005 marked as Paid — $55,800', color: 'green' },
            { children: 'ASS-2026-002 overdue notice sent', color: 'red' },
            { children: 'ASS-2026-004 created by J. Smith', color: 'blue' },
            { children: 'Bulk import completed — 12 records', color: 'blue' },
            { children: 'Monthly report generated', color: 'grey' },
          ]} />
        </Card>
      </Col>
    </Row>
  </PageShell>
);

const meta: Meta = {
  title: 'Page Templates/Dashboard/Workplace',
  tags: ['autodocs'],
  decorators: [(Story) => <ProConfigProvider intl={enUSIntl}><Story /></ProConfigProvider>],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Workplace dashboard: statistics, recent table, activity feed.' } } },
};
export default meta;
export const Default: StoryObj = { render: () => <DashboardPage /> };
