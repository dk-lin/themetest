import type { Meta, StoryObj } from '@storybook/react-vite';
import { Result, Descriptions } from 'antd';
import { NswButton } from '../components/NswButton';
import { PageShell } from './PageShell';

const Page = () => (
  <PageShell selectedKey="result-success" breadcrumbs={['Home', 'Result', 'Success']}>
    <Result
      status="success"
      title="Assessment Submitted Successfully"
      subTitle="Reference: ASS-2026-007 — The taxpayer will be notified within 24 hours."
      extra={[
        <NswButton key="list" variant="primary">Back to List</NswButton>,
        <NswButton key="new" variant="secondary">Create Another</NswButton>,
      ]}
    />
    <Descriptions bordered column={2} style={{ maxWidth: 600, margin: '0 auto' }}>
      <Descriptions.Item label="Reference">ASS-2026-007</Descriptions.Item>
      <Descriptions.Item label="Type">Payroll Tax</Descriptions.Item>
      <Descriptions.Item label="Taxpayer">Acme Holdings Pty Ltd</Descriptions.Item>
      <Descriptions.Item label="Amount">$42,500.00</Descriptions.Item>
    </Descriptions>
  </PageShell>
);

const meta: Meta = { title: 'Page Templates/Result/Success', tags: ['autodocs'], parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj = { render: () => <Page /> };
