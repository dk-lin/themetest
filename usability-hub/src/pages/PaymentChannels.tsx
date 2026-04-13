import { Typography, Card, DatePicker } from 'antd';
import ProTable from '@ant-design/pro-table';
import type { ProColumns } from '@ant-design/pro-table';
import { ProConfigProvider, enUSIntl } from '@ant-design/pro-provider';

const { Text } = Typography;

type ChannelRow = { key: string; channel: string; totalCount: number; totalValue: number; errorCount: number; errorValue: number };

const data: ChannelRow[] = [
  { key: '1', channel: 'BPAY', totalCount: 2848, totalValue: 9454065.35, errorCount: 45, errorValue: 312890.45 },
  { key: '2', channel: 'Direct Credit', totalCount: 1420, totalValue: 22684330.10, errorCount: 12, errorValue: 45230.10 },
  { key: '3', channel: 'Direct Debit', totalCount: 1234, totalValue: 3171037.52, errorCount: 8, errorValue: 23456.78 },
  { key: '4', channel: 'Web Credit Card', totalCount: 114, totalValue: 3656130.38, errorCount: 34, errorValue: 1534210.45 },
  { key: '5', channel: 'IVR Credit Card', totalCount: 38, totalValue: 218899.00, errorCount: 2, errorValue: 4500.00 },
  { key: '6', channel: 'Australia Post', totalCount: 8424, totalValue: 2424068.81, errorCount: 42, errorValue: 1077623.30 },
  { key: '7', channel: 'Service NSW', totalCount: 479, totalValue: 85375.20, errorCount: 14, errorValue: 48016.85 },
  { key: '8', channel: 'EFT', totalCount: 0, totalValue: 0, errorCount: 0, errorValue: 0 },
];

const fmtAud = (v: number) => '$' + v.toLocaleString('en-AU', { minimumFractionDigits: 2 });

const columns: ProColumns<ChannelRow>[] = [
  { title: 'Payment channel', dataIndex: 'channel', width: 200 },
  { title: 'Total count', dataIndex: 'totalCount', align: 'right', width: 130, render: (_, r) => r.totalCount.toLocaleString(), sorter: (a, b) => a.totalCount - b.totalCount },
  { title: 'Total value ($)', dataIndex: 'totalValue', align: 'right', width: 180, render: (_, r) => fmtAud(r.totalValue), sorter: (a, b) => a.totalValue - b.totalValue },
  { title: 'Error count', dataIndex: 'errorCount', align: 'right', width: 130, render: (_, r) => r.errorCount.toLocaleString(), sorter: (a, b) => a.errorCount - b.errorCount },
  { title: 'Error value ($)', dataIndex: 'errorValue', align: 'right', width: 180, render: (_, r) => fmtAud(r.errorValue), sorter: (a, b) => a.errorValue - b.errorValue },
];

export default function PaymentChannels() {
  return (
    <ProConfigProvider intl={enUSIntl}>
      <>
        <div style={{ background: '#fff', padding: '16px 24px', borderBottom: '1px solid #f0f0f0' }}>
          <Text type="secondary" style={{ fontSize: 14 }}>Payment integrator / Reports / </Text>
          <Text style={{ fontSize: 14 }}>Payment channels</Text>
          <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: 20 }}>Payment channels</Text></div>
        </div>
        <div style={{ padding: 16 }}>
          <ProTable<ChannelRow>
            columns={columns}
            dataSource={data}
            rowKey="key"
            search={false}
            pagination={false}
            options={{ density: true, setting: true }}
            headerTitle="Channel breakdown"
            toolBarRender={() => [<DatePicker.RangePicker key="date" style={{ width: 280 }} />]}
            size="middle"
          />
        </div>
      </>
    </ProConfigProvider>
  );
}
