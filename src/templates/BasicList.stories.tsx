import type { Meta, StoryObj } from '@storybook/react-vite';
import { Row, Col, Card, Space } from 'antd';
import { NswButton } from '../components/NswButton';
import { NswList } from '../components/NswList';
import { NswStatistic } from '../components/NswStatistic';
import { StatusBadge } from '../components/StatusBadge';
import { nswTokens } from '../theme';
import { PageShell } from './PageShell';

type Item = { id: string; reference: string; taxpayer: string; type: string; amount: number; date: string; status: 'Active' | 'Overdue' | 'Paid' };
const data: Item[] = [
  { id: '1', reference: 'ASS-2026-001', taxpayer: 'Acme Holdings', type: 'Payroll Tax', amount: 42500, date: '2026-04-15', status: 'Active' },
  { id: '2', reference: 'ASS-2026-002', taxpayer: 'Harbour Corp', type: 'Land Tax', amount: 18900, date: '2026-03-01', status: 'Overdue' },
  { id: '3', reference: 'ASS-2026-003', taxpayer: 'Metro Developments', type: 'Stamp Duty', amount: 67200, date: '2026-05-20', status: 'Paid' },
  { id: '4', reference: 'ASS-2026-004', taxpayer: 'Coastal Logistics', type: 'Payroll Tax', amount: 31000, date: '2026-04-30', status: 'Active' },
  { id: '5', reference: 'ASS-2026-005', taxpayer: 'Summit Finance', type: 'Land Tax', amount: 55800, date: '2026-06-01', status: 'Overdue' },
  { id: '6', reference: 'ASS-2026-006', taxpayer: 'Greenfield Estates', type: 'Stamp Duty', amount: 23400, date: '2026-02-28', status: 'Paid' },
];
const sMap: Record<string, 'success' | 'error' | 'info'> = { Paid: 'success', Overdue: 'error', Active: 'info' };

const Page = () => (
  <PageShell selectedKey="list-basic" breadcrumbs={['Home', 'List', 'Basic List']}>
    <Row gutter={16} style={{ marginBottom: 24 }}>
      <Col span={6}><Card><NswStatistic title="Total" value={6} /></Card></Col>
      <Col span={6}><Card><NswStatistic title="Active" value={2} valueStyle={{ color: nswTokens.status.info }} /></Card></Col>
      <Col span={6}><Card><NswStatistic title="Overdue" value={2} valueStyle={{ color: nswTokens.status.error }} /></Card></Col>
      <Col span={6}><Card><NswStatistic title="Paid" value={2} valueStyle={{ color: nswTokens.status.success }} /></Card></Col>
    </Row>
    <Card>
      <NswList
        dataSource={data}
        renderItem={item => (
          <NswList.Item
            key={item.id}
            actions={[
              <NswButton key="edit" variant="ghost" size="small">Edit</NswButton>,
              <NswButton key="del" variant="ghost" size="small">Delete</NswButton>,
            ]}
          >
            <NswList.Item.Meta
              title={<span style={{ color: nswTokens.grey['01'] }}>{item.reference} — {item.taxpayer} <StatusBadge type={sMap[item.status]}>{item.status}</StatusBadge></span>}
              description={`${item.type} · $${item.amount.toLocaleString('en-AU')} · Due ${item.date}`}
            />
          </NswList.Item>
        )}
      />
    </Card>
  </PageShell>
);

const meta: Meta = { title: 'Page Templates/List/Basic List', tags: ['autodocs'], parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj = { render: () => <Page /> };
