import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, Descriptions } from 'antd';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import type { ProColumns } from '../components/NswProTable';
import { NswProTable } from '../components/NswProTable';
import { NswTabs } from '../components/NswTabs';
import { NswList } from '../components/NswList';
import { NswTag } from '../components/NswTag';
import { StatusBadge } from '../components/StatusBadge';
import { nswTokens } from '../theme';
import { PageShell } from './PageShell';

type LogEntry = { id: string; time: string; operator: string; action: string; status: string };
const logs: LogEntry[] = [
  { id: '1', time: '2026-03-20 09:15', operator: 'J. Smith', action: 'Created assessment', status: 'Success' },
  { id: '2', time: '2026-03-20 10:30', operator: 'M. Chen', action: 'Updated amount', status: 'Success' },
  { id: '3', time: '2026-03-20 14:00', operator: 'System', action: 'Sent notice', status: 'Success' },
  { id: '4', time: '2026-03-21 08:45', operator: 'J. Smith', action: 'Added document', status: 'Success' },
  { id: '5', time: '2026-03-21 16:20', operator: 'System', action: 'Payment received', status: 'Pending' },
];
const logCols: ProColumns<LogEntry>[] = [
  { title: 'Time', dataIndex: 'time', width: 160 },
  { title: 'Operator', dataIndex: 'operator' },
  { title: 'Action', dataIndex: 'action' },
  { title: 'Status', dataIndex: 'status', render: (_, r) => <StatusBadge type={r.status === 'Success' ? 'success' : 'pending'}>{r.status}</StatusBadge> },
];
const docs = [
  { name: 'Payroll_Return_Q1_2026.pdf', size: '2.4 MB' },
  { name: 'ABN_Certificate.pdf', size: '156 KB' },
  { name: 'Supporting_Evidence.xlsx', size: '890 KB' },
];

const Page = () => (
  <PageShell selectedKey="profile-advanced" breadcrumbs={['Home', 'Profile', 'Advanced']}>
    <Card style={{ marginBottom: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ margin: 0, color: nswTokens.grey['01'] }}>ASS-2026-001</h2>
        <StatusBadge type="info">Active</StatusBadge>
      </div>
      <NswTabs items={[
        { key: 'details', label: 'Details', children: (
          <Descriptions bordered column={{ xs: 1, sm: 2 }}>
            <Descriptions.Item label="Reference">ASS-2026-001</Descriptions.Item>
            <Descriptions.Item label="Type"><NswTag>Payroll Tax</NswTag></Descriptions.Item>
            <Descriptions.Item label="Taxpayer">Acme Holdings Pty Ltd</Descriptions.Item>
            <Descriptions.Item label="ABN">12 345 678 901</Descriptions.Item>
            <Descriptions.Item label="Amount">$42,500.00</Descriptions.Item>
            <Descriptions.Item label="Due Date">15 April 2026</Descriptions.Item>
            <Descriptions.Item label="Period">Q1 2026</Descriptions.Item>
            <Descriptions.Item label="Lodged By">J. Smith</Descriptions.Item>
          </Descriptions>
        )},
        { key: 'log', label: 'Operations Log', children: (
          <NswProTable<LogEntry> columns={logCols} dataSource={logs} rowKey="id" search={false} pagination={false} toolBarRender={false} size="small" />
        )},
        { key: 'docs', label: 'Documents', children: (
          <NswList dataSource={docs} renderItem={d => (
            <NswList.Item key={d.name} actions={[<a key="dl">Download</a>]}>
              <NswList.Item.Meta title={<span style={{ color: nswTokens.grey['01'] }}>{d.name}</span>} description={d.size} />
            </NswList.Item>
          )} />
        )},
      ]} />
    </Card>
  </PageShell>
);

const meta: Meta = {
  title: 'Page Templates/Profile/Advanced', tags: ['autodocs'],
  decorators: [(Story) => <ProConfigProvider intl={enUSIntl}><Story /></ProConfigProvider>],
  parameters: { layout: 'fullscreen' },
};
export default meta;
export const Default: StoryObj = { render: () => <Page /> };
