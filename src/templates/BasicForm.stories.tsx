import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, Form, Input, Select, InputNumber, DatePicker } from 'antd';
import { NswButton } from '../components/NswButton';
import { PageShell } from './PageShell';

const Page = () => (
  <PageShell selectedKey="form-basic" breadcrumbs={['Home', 'Form', 'Basic Form']}>
    <Card title="Lodge Assessment" style={{ maxWidth: 600, margin: '0 auto' }}>
      <Form layout="vertical">
        <Form.Item label="Taxpayer Name" name="taxpayer" rules={[{ required: true }]}><Input placeholder="Legal entity name" /></Form.Item>
        <Form.Item label="ABN" name="abn" rules={[{ required: true }]}><Input placeholder="11 digit ABN" /></Form.Item>
        <Form.Item label="Revenue Type" name="type" rules={[{ required: true }]}><Select options={[{ value: 'Payroll Tax' }, { value: 'Land Tax' }, { value: 'Stamp Duty' }]} /></Form.Item>
        <Form.Item label="Assessment Period" name="period"><DatePicker.RangePicker style={{ width: '100%' }} /></Form.Item>
        <Form.Item label="Taxable Amount" name="amount" rules={[{ required: true }]}><InputNumber prefix="$" style={{ width: '100%' }} min={0} /></Form.Item>
        <Form.Item label="Notes" name="notes"><Input.TextArea rows={4} /></Form.Item>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <NswButton variant="secondary">Cancel</NswButton>
          <NswButton variant="primary">Submit</NswButton>
        </div>
      </Form>
    </Card>
  </PageShell>
);

const meta: Meta = { title: 'Page Templates/Form/Basic Form', tags: ['autodocs'], parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj = { render: () => <Page /> };
