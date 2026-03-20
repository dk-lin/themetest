import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { PlusOutlined, ExportOutlined } from '@ant-design/icons';
import { Descriptions, Form, Input, Select, InputNumber } from 'antd';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import type { ProColumns } from '../components/NswProTable';
import { NswProTable } from '../components/NswProTable';
import { NswButton } from '../components/NswButton';
import { NswModal } from '../components/NswModal';
import { NswDrawer } from '../components/NswDrawer';
import { NswTag } from '../components/NswTag';
import { StatusBadge } from '../components/StatusBadge';
import { PageShell } from './PageShell';

type Assessment = {
  id: string; reference: string; taxpayer: string;
  type: 'Payroll Tax' | 'Land Tax' | 'Stamp Duty';
  amount: number; dueDate: string;
  status: 'Active' | 'Overdue' | 'Paid' | 'Draft';
};

const mockData: Assessment[] = [
  { id: '1', reference: 'ASS-2026-001', taxpayer: 'Acme Holdings Pty Ltd', type: 'Payroll Tax', amount: 42500, dueDate: '2026-04-15', status: 'Active' },
  { id: '2', reference: 'ASS-2026-002', taxpayer: 'Harbour Corp', type: 'Land Tax', amount: 18900, dueDate: '2026-03-01', status: 'Overdue' },
  { id: '3', reference: 'ASS-2026-003', taxpayer: 'Metro Developments', type: 'Stamp Duty', amount: 67200, dueDate: '2026-05-20', status: 'Paid' },
  { id: '4', reference: 'ASS-2026-004', taxpayer: 'Coastal Logistics', type: 'Payroll Tax', amount: 31000, dueDate: '2026-04-30', status: 'Draft' },
  { id: '5', reference: 'ASS-2026-005', taxpayer: 'Summit Finance Group', type: 'Land Tax', amount: 55800, dueDate: '2026-06-01', status: 'Active' },
  { id: '6', reference: 'ASS-2026-006', taxpayer: 'Greenfield Estates', type: 'Stamp Duty', amount: 23400, dueDate: '2026-02-28', status: 'Overdue' },
];

const statusMap: Record<string, 'success' | 'error' | 'pending' | 'info'> = { Paid: 'success', Overdue: 'error', Active: 'info', Draft: 'pending' };

const CrudTablePage = () => {
  const [createOpen, setCreateOpen] = useState(false);
  const [editRecord, setEditRecord] = useState<Assessment | null>(null);
  const [form] = Form.useForm();

  const columns: ProColumns<Assessment>[] = [
    { title: 'Reference', dataIndex: 'reference', copyable: true, width: 160 },
    { title: 'Taxpayer', dataIndex: 'taxpayer', ellipsis: true },
    { title: 'Type', dataIndex: 'type', filters: true, onFilter: true, valueEnum: { 'Payroll Tax': { text: 'Payroll Tax' }, 'Land Tax': { text: 'Land Tax' }, 'Stamp Duty': { text: 'Stamp Duty' } } },
    { title: 'Amount', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, render: (_, r) => `$${r.amount.toLocaleString('en-AU', { minimumFractionDigits: 2 })}` },
    { title: 'Due Date', dataIndex: 'dueDate', valueType: 'date', sorter: (a, b) => a.dueDate.localeCompare(b.dueDate) },
    { title: 'Status', dataIndex: 'status', render: (_, r) => <StatusBadge type={statusMap[r.status]}>{r.status}</StatusBadge>, filters: true, onFilter: true, valueEnum: { Active: { text: 'Active' }, Overdue: { text: 'Overdue' }, Paid: { text: 'Paid' }, Draft: { text: 'Draft' } } },
    { title: 'Actions', valueType: 'option', width: 120, render: (_, r) => <NswButton variant="ghost" size="small" onClick={() => setEditRecord(r)}>Edit</NswButton> },
  ];

  return (
    <PageShell selectedKey="list-table" breadcrumbs={['Home', 'List', 'Table List']}>
      <NswProTable<Assessment>
        columns={columns} dataSource={mockData} rowKey="id"
        search={{ labelWidth: 'auto' }} pagination={{ pageSize: 5 }} dateFormatter="string"
        headerTitle="Assessments"
        toolBarRender={() => [
          <NswButton key="export" variant="secondary" icon={<ExportOutlined />}>Export</NswButton>,
          <NswButton key="create" variant="primary" icon={<PlusOutlined />} onClick={() => setCreateOpen(true)}>New Assessment</NswButton>,
        ]}
      />
      <NswModal title="New Assessment" open={createOpen} onCancel={() => setCreateOpen(false)} onOk={() => setCreateOpen(false)} okText="Create">
        <Form layout="vertical" form={form}>
          <Form.Item label="Taxpayer" name="taxpayer" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item label="Type" name="type" rules={[{ required: true }]}><Select options={[{ value: 'Payroll Tax' }, { value: 'Land Tax' }, { value: 'Stamp Duty' }]} /></Form.Item>
          <Form.Item label="Amount" name="amount" rules={[{ required: true }]}><InputNumber prefix="$" style={{ width: '100%' }} /></Form.Item>
        </Form>
      </NswModal>
      <NswDrawer title={`Edit ${editRecord?.reference ?? ''}`} open={!!editRecord} onClose={() => setEditRecord(null)} width={480}>
        {editRecord && (
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="Reference">{editRecord.reference}</Descriptions.Item>
            <Descriptions.Item label="Taxpayer">{editRecord.taxpayer}</Descriptions.Item>
            <Descriptions.Item label="Type"><NswTag>{editRecord.type}</NswTag></Descriptions.Item>
            <Descriptions.Item label="Amount">${editRecord.amount.toLocaleString('en-AU', { minimumFractionDigits: 2 })}</Descriptions.Item>
            <Descriptions.Item label="Status"><StatusBadge type={statusMap[editRecord.status]}>{editRecord.status}</StatusBadge></Descriptions.Item>
          </Descriptions>
        )}
      </NswDrawer>
    </PageShell>
  );
};

const meta: Meta = {
  title: 'Page Templates/List/Table List',
  tags: ['autodocs'],
  decorators: [(Story) => <ProConfigProvider intl={enUSIntl}><Story /></ProConfigProvider>],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'CRUD table page: ProTable with search, create modal, edit drawer.' } } },
};
export default meta;
export const Default: StoryObj = { render: () => <CrudTablePage /> };
