import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, Form, Input, Select, InputNumber, DatePicker, Row, Col, Upload } from 'antd';
import { InboxOutlined } from '@ant-design/icons';
import { NswButton } from '../components/NswButton';
import { NswDivider } from '../components/NswDivider';
import { NswSegmented } from '../components/NswSegmented';
import { nswTokens } from '../theme';
import { PageShell } from './PageShell';

const SectionTitle = ({ children }: { children: string }) => (
  <h3 style={{ margin: '0 0 16px', color: nswTokens.grey['01'], fontWeight: nswTokens.typography.weight.semibold }}>{children}</h3>
);

const Page = () => (
  <PageShell selectedKey="form-advanced" breadcrumbs={['Home', 'Form', 'Advanced Form']}>
    <Card>
      <Form layout="vertical">
        <SectionTitle>Taxpayer Information</SectionTitle>
        <Row gutter={16}>
          <Col xs={24} sm={12}><Form.Item label="Taxpayer Name" name="name" rules={[{ required: true }]}><Input /></Form.Item></Col>
          <Col xs={24} sm={12}><Form.Item label="ABN" name="abn" rules={[{ required: true }]}><Input /></Form.Item></Col>
          <Col xs={24} sm={8}><Form.Item label="Entity Type" name="entity"><Select options={[{ value: 'Company' }, { value: 'Trust' }, { value: 'Individual' }]} /></Form.Item></Col>
          <Col xs={24} sm={8}><Form.Item label="Contact Email" name="email"><Input /></Form.Item></Col>
          <Col xs={24} sm={8}><Form.Item label="Phone" name="phone"><Input /></Form.Item></Col>
        </Row>

        <NswDivider />
        <SectionTitle>Assessment Details</SectionTitle>
        <Row gutter={16}>
          <Col xs={24} sm={8}><Form.Item label="Revenue Type" name="type" rules={[{ required: true }]}><Select options={[{ value: 'Payroll Tax' }, { value: 'Land Tax' }, { value: 'Stamp Duty' }]} /></Form.Item></Col>
          <Col xs={24} sm={8}><Form.Item label="Period" name="period"><DatePicker.RangePicker style={{ width: '100%' }} /></Form.Item></Col>
          <Col xs={24} sm={8}><Form.Item label="Amount" name="amount"><InputNumber prefix="$" style={{ width: '100%' }} min={0} /></Form.Item></Col>
          <Col xs={24} sm={8}><Form.Item label="Payment Terms" name="terms"><Select options={[{ value: '30', label: '30 days' }, { value: '60', label: '60 days' }, { value: '90', label: '90 days' }]} /></Form.Item></Col>
          <Col xs={24} sm={8}>
            <Form.Item label="Priority" name="priority">
              <NswSegmented aria-label="Priority level" options={['Normal', 'High', 'Urgent']} block />
            </Form.Item>
          </Col>
        </Row>

        <NswDivider />
        <SectionTitle>Supporting Documents</SectionTitle>
        <Upload.Dragger name="files" multiple>
          <p className="ant-upload-drag-icon"><InboxOutlined /></p>
          <p className="ant-upload-text">Click or drag files to upload</p>
          <p className="ant-upload-hint">Support for single or bulk upload of supporting documents.</p>
        </Upload.Dragger>

        <NswDivider />
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <NswButton variant="ghost">Cancel</NswButton>
          <NswButton variant="secondary">Save Draft</NswButton>
          <NswButton variant="primary">Submit</NswButton>
        </div>
      </Form>
    </Card>
  </PageShell>
);

const meta: Meta = { title: 'Page Templates/Form/Advanced Form', tags: ['autodocs'], parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj = { render: () => <Page /> };
