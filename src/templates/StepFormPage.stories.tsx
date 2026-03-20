import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Card, Form, Input, Select, InputNumber, DatePicker, Result } from 'antd';
import { NswButton } from '../components/NswButton';
import { NswSteps } from '../components/NswSteps';
import { NswDivider } from '../components/NswDivider';
import { PageShell } from './PageShell';

const Step1 = () => (
  <Form layout="vertical" style={{ maxWidth: 480 }}>
    <Form.Item label="Taxpayer name" name="taxpayer" rules={[{ required: true }]}><Input placeholder="Legal entity name" /></Form.Item>
    <Form.Item label="ABN" name="abn" rules={[{ required: true }]}><Input placeholder="11 digit ABN" /></Form.Item>
    <Form.Item label="Contact email" name="email" rules={[{ required: true, type: 'email' }]}><Input /></Form.Item>
  </Form>
);

const Step2 = () => (
  <Form layout="vertical" style={{ maxWidth: 480 }}>
    <Form.Item label="Revenue type" name="type" rules={[{ required: true }]}><Select options={[{ value: 'Payroll Tax' }, { value: 'Land Tax' }, { value: 'Stamp Duty' }]} /></Form.Item>
    <Form.Item label="Assessment period" name="period" rules={[{ required: true }]}><DatePicker.RangePicker style={{ width: '100%' }} /></Form.Item>
    <Form.Item label="Amount" name="amount" rules={[{ required: true }]}><InputNumber prefix="$" style={{ width: '100%' }} min={0} /></Form.Item>
  </Form>
);

const StepFormPage = () => {
  const [current, setCurrent] = useState(0);

  return (
    <PageShell selectedKey="form-step" breadcrumbs={['Home', 'Form', 'Step Form']}>
      <Card title="Create Assessment" style={{ maxWidth: 720, margin: '0 auto' }}>
        <NswSteps current={current} items={[{ title: 'Taxpayer Details' }, { title: 'Assessment Info' }, { title: 'Complete' }]} style={{ marginBottom: 32 }} />
        <NswDivider />
        {current === 0 && <Step1 />}
        {current === 1 && <Step2 />}
        {current === 2 && <Result status="success" title="Assessment Created" subTitle="Reference ASS-2026-007 has been created." />}
        <NswDivider />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          {current > 0 && current < 2 && <NswButton variant="secondary" onClick={() => setCurrent(c => c - 1)}>Previous</NswButton>}
          {current < 1 && <NswButton variant="primary" onClick={() => setCurrent(1)}>Next</NswButton>}
          {current === 1 && <NswButton variant="primary" onClick={() => setCurrent(2)}>Submit</NswButton>}
          {current === 2 && <NswButton variant="primary" onClick={() => setCurrent(0)}>Create Another</NswButton>}
        </div>
      </Card>
    </PageShell>
  );
};

const meta: Meta = {
  title: 'Page Templates/Form/Step Form',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Multi-step wizard form with progress stepper.' } } },
};
export default meta;
export const Default: StoryObj = { render: () => <StepFormPage /> };
