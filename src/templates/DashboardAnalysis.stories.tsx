import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowUpOutlined } from '@ant-design/icons';
import { Row, Col, Card } from 'antd';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import type { ProColumns } from '../components/NswProTable';
import { NswProTable } from '../components/NswProTable';
import { NswStatistic } from '../components/NswStatistic';
import { NswProgress } from '../components/NswProgress';
import { nswTokens } from '../theme';
import { PageShell } from './PageShell';

type TopTaxpayer = { id: string; rank: number; taxpayer: string; type: string; amount: number };
const topData: TopTaxpayer[] = [
  { id: '1', rank: 1, taxpayer: 'Acme Holdings Pty Ltd', type: 'Payroll Tax', amount: 425000 },
  { id: '2', rank: 2, taxpayer: 'Metro Developments', type: 'Stamp Duty', amount: 372000 },
  { id: '3', rank: 3, taxpayer: 'Summit Finance Group', type: 'Land Tax', amount: 298000 },
  { id: '4', rank: 4, taxpayer: 'Harbour Corp', type: 'Payroll Tax', amount: 245000 },
  { id: '5', rank: 5, taxpayer: 'Coastal Logistics', type: 'Land Tax', amount: 189000 },
];
const cols: ProColumns<TopTaxpayer>[] = [
  { title: '#', dataIndex: 'rank', width: 50 },
  { title: 'Taxpayer', dataIndex: 'taxpayer' },
  { title: 'Revenue Type', dataIndex: 'type' },
  { title: 'Amount', dataIndex: 'amount', render: (_, r) => `$${r.amount.toLocaleString('en-AU')}` },
];

const Page = () => (
  <PageShell selectedKey="dashboard-analysis" breadcrumbs={['Home', 'Dashboard', 'Analysis']} title="Analysis">
    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
      <Col xs={24} sm={12} lg={6}><Card><NswStatistic title="Total Revenue" value={12450000} prefix="$" precision={0} /></Card></Col>
      <Col xs={24} sm={12} lg={6}><Card><NswStatistic title="Assessments Issued" value={3842} suffix={<ArrowUpOutlined style={{ fontSize: 14, color: nswTokens.status.success }} />} /></Card></Col>
      <Col xs={24} sm={12} lg={6}><Card><NswStatistic title="Collection Rate" value={87.3} suffix="%" valueStyle={{ color: nswTokens.status.success }} /></Card></Col>
      <Col xs={24} sm={12} lg={6}><Card><NswStatistic title="Overdue Amount" value={1620000} prefix="$" precision={0} valueStyle={{ color: nswTokens.status.error }} /></Card></Col>
    </Row>
    <Row gutter={[24, 24]}>
      <Col xs={24} lg={12}>
        <Card title="Revenue by Type">
          {[{ label: 'Payroll Tax', pct: 45 }, { label: 'Land Tax', pct: 30 }, { label: 'Stamp Duty', pct: 25 }].map(r => (
            <div key={r.label} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, color: nswTokens.grey['01'] }}><span>{r.label}</span><span>{r.pct}%</span></div>
              <NswProgress percent={r.pct} showInfo={false} />
            </div>
          ))}
        </Card>
      </Col>
      <Col xs={24} lg={12}>
        <NswProTable<TopTaxpayer> columns={cols} dataSource={topData} rowKey="id" search={false} pagination={false} headerTitle="Top Taxpayers" toolBarRender={false} size="small" />
      </Col>
    </Row>
  </PageShell>
);

const meta: Meta = {
  title: 'Page Templates/Dashboard/Analysis', tags: ['autodocs'],
  decorators: [(Story) => <ProConfigProvider intl={enUSIntl}><Story /></ProConfigProvider>],
  parameters: { layout: 'fullscreen' },
};
export default meta;
export const Default: StoryObj = { render: () => <Page /> };
