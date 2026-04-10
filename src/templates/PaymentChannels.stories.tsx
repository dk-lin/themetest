import type { Meta, StoryObj } from '@storybook/react-vite';
import { ConfigProvider } from 'antd';
import enUS from 'antd/locale/en_US';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';
import type { ProColumns } from '../components/NswProTable';
import { NswProTable } from '../components/NswProTable';
import { NswRangePicker } from '../components/NswDatePicker';
import { NswText } from '../components/NswTypography';
import PageShell from './_shared/PageShell';

type ChannelRow = { key: string; channel: string; totalCount: number; totalValue: number; errorCount: number; errorValue: number };

const data: ChannelRow[] = [
  { key: '1', channel: 'BPAY', totalCount: 45230, totalValue: 89456123.45, errorCount: 312, errorValue: 1245678.90 },
  { key: '2', channel: 'Direct Credit', totalCount: 38912, totalValue: 156234567.89, errorCount: 45, errorValue: 234567.12 },
  { key: '3', channel: 'Direct Debit', totalCount: 12456, totalValue: 34567890.12, errorCount: 89, errorValue: 567890.34 },
  { key: '4', channel: 'Web Credit Card', totalCount: 8934, totalValue: 12345678.90, errorCount: 156, errorValue: 890123.45 },
  { key: '5', channel: 'IVR Credit Card', totalCount: 2341, totalValue: 4567890.12, errorCount: 23, errorValue: 45678.90 },
  { key: '6', channel: 'Australia Post', totalCount: 15678, totalValue: 67890123.45, errorCount: 67, errorValue: 345678.12 },
  { key: '7', channel: 'Service NSW', totalCount: 9876, totalValue: 23456789.01, errorCount: 34, errorValue: 123456.78 },
  { key: '8', channel: 'EFT', totalCount: 6543, totalValue: 45678901.23, errorCount: 12, errorValue: 67890.12 },
];

const fmtAud = (v: number) => '$' + v.toLocaleString('en-AU', { minimumFractionDigits: 2 });

const columns: ProColumns<ChannelRow>[] = [
  { title: 'Payment channel', dataIndex: 'channel', width: 200 },
  { title: 'Total count', dataIndex: 'totalCount', align: 'right', width: 130, render: (_, r) => r.totalCount.toLocaleString(), sorter: (a, b) => a.totalCount - b.totalCount },
  { title: 'Total value ($)', dataIndex: 'totalValue', align: 'right', width: 180, render: (_, r) => fmtAud(r.totalValue), sorter: (a, b) => a.totalValue - b.totalValue },
  { title: 'Error count', dataIndex: 'errorCount', align: 'right', width: 130, render: (_, r) => r.errorCount.toLocaleString(), sorter: (a, b) => a.errorCount - b.errorCount },
  { title: 'Error value ($)', dataIndex: 'errorValue', align: 'right', width: 180, render: (_, r) => fmtAud(r.errorValue), sorter: (a, b) => a.errorValue - b.errorValue },
];

function PaymentChannelsPage() {
  return (
    <ConfigProvider locale={enUS}>
    <ProConfigProvider intl={enUSIntl}>
    <PageShell selectedKey="payment-channels" breadcrumb={[{ label: 'Payment integrator' }, { label: 'Reports' }, { label: 'Payment channels', active: true }]} title="Payment channels">
      <NswProTable<ChannelRow>
        columns={columns} dataSource={data} rowKey="key" search={false}
        pagination={false} options={{ density: true, setting: true }}
        headerTitle="Channel breakdown" size="middle"
        toolBarRender={() => [<NswRangePicker key="date" label="Date range" hideLabel style={{ width: 280 }} />]}
      />
    </PageShell>
    </ProConfigProvider>
    </ConfigProvider>
  );
}

const meta: Meta = {
  title: 'Payment Integrator Demo/Payment Channels',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const Default: StoryObj = { render: () => <PaymentChannelsPage /> };
