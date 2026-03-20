import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowLeftOutlined, EditOutlined, PrinterOutlined } from '@ant-design/icons';
import { Descriptions, Row, Col, Card } from 'antd';
import { NswButton } from '../components/NswButton';
import { NswTimeline } from '../components/NswTimeline';
import { NswTag } from '../components/NswTag';
import { StatusBadge } from '../components/StatusBadge';
import { NswStatistic } from '../components/NswStatistic';
import { nswTokens } from '../theme';
import { PageShell } from './PageShell';

const DetailPage = () => (
  <PageShell selectedKey="profile-basic" breadcrumbs={['Home', 'Profile', 'Basic']}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <NswButton variant="ghost" icon={<ArrowLeftOutlined />} aria-label="Back to list" />
        <h1 style={{ margin: 0, fontSize: 24, color: nswTokens.grey['01'] }}>ASS-2026-001</h1>
        <StatusBadge type="info">Active</StatusBadge>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <NswButton variant="secondary" icon={<PrinterOutlined />}>Print</NswButton>
        <NswButton variant="primary" icon={<EditOutlined />}>Edit</NswButton>
      </div>
    </div>
    <Row gutter={[24, 24]}>
      <Col xs={24} lg={16}>
        <Card>
          <Descriptions title="Assessment Details" bordered column={{ xs: 1, sm: 2 }}>
            <Descriptions.Item label="Reference">ASS-2026-001</Descriptions.Item>
            <Descriptions.Item label="Type"><NswTag>Payroll Tax</NswTag></Descriptions.Item>
            <Descriptions.Item label="Taxpayer">Acme Holdings Pty Ltd</Descriptions.Item>
            <Descriptions.Item label="ABN">12 345 678 901</Descriptions.Item>
            <Descriptions.Item label="Amount">$42,500.00</Descriptions.Item>
            <Descriptions.Item label="Due Date">15 April 2026</Descriptions.Item>
            <Descriptions.Item label="Period">Q1 2026 (Jan–Mar)</Descriptions.Item>
            <Descriptions.Item label="Lodged By">J. Smith</Descriptions.Item>
          </Descriptions>
        </Card>
        <Row gutter={16} style={{ marginTop: 24 }}>
          <Col span={8}><Card><NswStatistic title="Assessed" value={42500} prefix="$" precision={2} /></Card></Col>
          <Col span={8}><Card><NswStatistic title="Paid" value={18000} prefix="$" precision={2} /></Card></Col>
          <Col span={8}><Card><NswStatistic title="Outstanding" value={24500} prefix="$" precision={2} valueStyle={{ color: nswTokens.status.error }} /></Card></Col>
        </Row>
      </Col>
      <Col xs={24} lg={8}>
        <Card title="Activity">
          <NswTimeline items={[
            { children: 'Assessment created', color: 'blue' },
            { children: 'Notice issued to taxpayer', color: 'blue' },
            { children: 'Partial payment received — $18,000.00', color: 'green' },
            { children: 'Payment reminder sent', color: 'orange' },
            { children: 'Awaiting remaining balance', color: 'grey' },
          ]} />
        </Card>
      </Col>
    </Row>
  </PageShell>
);

const meta: Meta = {
  title: 'Page Templates/Profile/Basic',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Record detail page: descriptions, statistics, activity timeline.' } } },
};
export default meta;
export const Default: StoryObj = { render: () => <DetailPage /> };
