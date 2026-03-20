import type { Meta, StoryObj } from '@storybook/react-vite';
import { Row, Col, Card } from 'antd';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import type { ProColumns } from '../components/NswProTable';
import { NswProTable } from '../components/NswProTable';
import { NswStatistic } from '../components/NswStatistic';
import { NswProgress } from '../components/NswProgress';
import { StatusBadge } from '../components/StatusBadge';
import { nswTokens } from '../theme';
import { PageShell } from './PageShell';

type Txn = { id: string; time: string; reference: string; type: string; amount: number; status: 'Success' | 'Processing' | 'Failed' };
const txns: Txn[] = [
  { id: '1', time: '09:42:15', reference: 'TXN-88401', type: 'Payroll Tax', amount: 12500, status: 'Success' },
  { id: '2', time: '09:41:58', reference: 'TXN-88400', type: 'Land Tax', amount: 8900, status: 'Processing' },
  { id: '3', time: '09:41:32', reference: 'TXN-88399', type: 'Stamp Duty', amount: 45200, status: 'Success' },
  { id: '4', time: '09:40:47', reference: 'TXN-88398', type: 'Payroll Tax', amount: 3100, status: 'Failed' },
  { id: '5', time: '09:40:12', reference: 'TXN-88397', type: 'Land Tax', amount: 22000, status: 'Success' },
  { id: '6', time: '09:39:55', reference: 'TXN-88396', type: 'Stamp Duty', amount: 7800, status: 'Success' },
];
const statusMap: Record<string, 'success' | 'error' | 'pending'> = { Success: 'success', Failed: 'error', Processing: 'pending' };
const cols: ProColumns<Txn>[] = [
  { title: 'Time', dataIndex: 'time', width: 100 },
  { title: 'Reference', dataIndex: 'reference', width: 140 },
  { title: 'Type', dataIndex: 'type' },
  { title: 'Amount', dataIndex: 'amount', render: (_, r) => `$${r.amount.toLocaleString('en-AU')}` },
  { title: 'Status', dataIndex: 'status', render: (_, r) => <StatusBadge type={statusMap[r.status]}>{r.status}</StatusBadge> },
];

const Page = () => (
  <PageShell selectedKey="dashboard-monitor" breadcrumbs={['Home', 'Dashboard', 'Monitor']} title="Monitor">
    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
      <Col xs={24} sm={12} lg={6}><Card><NswStatistic title="Transactions Today" value={1247} /></Card></Col>
      <Col xs={24} sm={12} lg={6}><Card><NswStatistic title="Processing" value={23} valueStyle={{ color: nswTokens.status.warning }} /></Card></Col>
      <Col xs={24} sm={12} lg={6}><Card><NswStatistic title="Success Rate" value={99.2} suffix="%" valueStyle={{ color: nswTokens.status.success }} /></Card></Col>
      <Col xs={24} sm={12} lg={6}><Card><NswStatistic title="Avg Response" value={142} suffix="ms" /></Card></Col>
    </Row>
    <Row gutter={[24, 24]}>
      <Col xs={24} lg={16}>
        <NswProTable<Txn> columns={cols} dataSource={txns} rowKey="id" search={false} pagination={false} headerTitle="Live Transactions" toolBarRender={false} size="small" />
      </Col>
      <Col xs={24} lg={8}>
        <Card title="System Health">
          {[{ label: 'API Gateway', pct: 98 }, { label: 'Payment Engine', pct: 95 }, { label: 'Database', pct: 99 }].map(s => (
            <div key={s.label} style={{ textAlign: 'center', marginBottom: 24 }}>
              <NswProgress type="circle" percent={s.pct} size={80} strokeColor={s.pct >= 98 ? nswTokens.status.success : nswTokens.status.warning} />
              <div style={{ marginTop: 8, color: nswTokens.grey['01'] }}>{s.label}</div>
            </div>
          ))}
        </Card>
      </Col>
    </Row>
  </PageShell>
);

const meta: Meta = {
  title: 'Page Templates/Dashboard/Monitor', tags: ['autodocs'],
  decorators: [(Story) => <ProConfigProvider intl={enUSIntl}><Story /></ProConfigProvider>],
  parameters: { layout: 'fullscreen' },
};
export default meta;
export const Default: StoryObj = { render: () => <Page /> };
