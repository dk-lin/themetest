import { useState } from 'react';
import { Typography, Card, Input, Button, DatePicker, Table, Tag, Space, Form } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import StatusBadge from '../components/StatusBadge';
import { nswTokens } from '../theme';
import rawData from './transactions.json';

const { Text, Link } = Typography;

type Txn = {
  key: string; id: number; receiptDate: string; paymentMethod: string;
  sourceReceiptId: string; amount: number; sourceDetails: string;
  remitter: string; status: string; creditDebit: string; transactionType: string;
  revenueType: string; returnPeriod: string;
};

const fmt = (iso: string) => { const d = new Date(iso); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear(); };
const statusOpts = ['Imported','Exported','Error','Suspense','Ready to export','Bank DR'];
const revTypes = ['Payroll Tax','Land Tax','Stamp Duty','Mineral Royalty','Parking Space Levy','Gaming & Wagering','Health Insurance Levy','Emergency Services Levy','Fines & Penalties','Other'];
const retPeriods = ['Q1 2024','Q2 2024','Q3 2024','Q4 2024','FY2024'];
const fmtAud = (v: number) => '$' + v.toLocaleString('en-AU', { minimumFractionDigits: 2 });

const allTxns: Txn[] = (rawData as any[]).map((t: any, i: number) => ({
  key: String(t.id), id: t.id, receiptDate: fmt(t.receiptDate),
  paymentMethod: t.paymentMethod, sourceReceiptId: t.sourceReceiptId, amount: t.amount,
  sourceDetails: t.sourceDetails, remitter: t.remitter, status: statusOpts[i % statusOpts.length],
  creditDebit: t.creditDebit, transactionType: t.transactionType,
  revenueType: revTypes[i % revTypes.length], returnPeriod: retPeriods[i % retPeriods.length],
}));

const columns = [
  { title: 'Channel', dataIndex: 'paymentMethod', width: 120, render: (v: string) => <Tag style={{ margin: 0 }}>{v}</Tag> },
  { title: 'Transaction', dataIndex: 'sourceReceiptId', width: 130 },
  { title: 'Trace', dataIndex: 'id', width: 100, render: (v: number) => String(v).padStart(9, '0') },
  { title: 'Date', dataIndex: 'receiptDate', width: 100 },
  { title: 'Client', dataIndex: 'remitter', width: 180, ellipsis: true },
  { title: 'Type', dataIndex: 'transactionType', width: 100, render: (v: string) => <Tag style={{ margin: 0 }}>{v}</Tag> },
  { title: 'Revenue Type', dataIndex: 'revenueType', width: 120 },
  { title: 'Period', dataIndex: 'returnPeriod', width: 90 },
  { title: 'Status', dataIndex: 'status', width: 140, render: (v: string) => <StatusBadge status={v} /> },
  { title: 'Amount', dataIndex: 'amount', align: 'right' as const, width: 130, render: (v: number) => fmtAud(v) },
];

export default function Search() {
  const [results, setResults] = useState<Txn[] | null>(null);
  const [loading, setLoading] = useState(false);

  const onSearch = (values: any) => {
    setLoading(true);
    setTimeout(() => {
      let filtered = allTxns;
      if (values.client) filtered = filtered.filter(t => t.remitter.toLowerCase().includes(values.client.toLowerCase()));
      if (values.transactionId) filtered = filtered.filter(t => t.sourceReceiptId.toLowerCase().includes(values.transactionId.toLowerCase()));
      if (values.amount) {
        const cleanAmount = parseFloat(String(values.amount).replace(/[$,\s]/g, ''));
        if (!isNaN(cleanAmount)) filtered = filtered.filter(t => Math.abs(t.amount - cleanAmount) < 0.01);
      }
      if (values.fromDate) {
        const from = values.fromDate.format('DD/MM/YYYY');
        filtered = filtered.filter(t => t.receiptDate >= from);
      }
      setResults(filtered);
      setLoading(false);
    }, 500);
  };

  return (
    <>
      <div style={{ background: '#fff', padding: '16px 24px', borderBottom: '1px solid #f0f0f0' }}>
        <Text type="secondary" style={{ fontSize: 14 }}>Payment integrator / </Text>
        <Text style={{ fontSize: 14 }}>Search</Text>
        <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: 20 }}>Search</Text></div>
      </div>
      <div style={{ padding: 24 }}>
        <Card style={{ borderRadius: 4, marginBottom: 24 }}>
          <Form layout="inline" onFinish={onSearch} style={{ flexWrap: 'wrap', gap: 8 }}>
            <Form.Item name="client" style={{ marginBottom: 8 }}>
              <Input placeholder="Client" allowClear style={{ width: 200 }} />
            </Form.Item>
            <Form.Item name="transactionId" style={{ marginBottom: 8 }}>
              <Input placeholder="Transaction ID" allowClear style={{ width: 180 }} />
            </Form.Item>
            <Form.Item name="amount" style={{ marginBottom: 8 }}>
              <Input placeholder="Amount" allowClear style={{ width: 140 }} prefix="$" />
            </Form.Item>
            <Form.Item name="fromDate" style={{ marginBottom: 8 }}>
              <DatePicker placeholder="From date" format="DD/MM/YYYY" style={{ width: 160 }} />
            </Form.Item>
            <Form.Item style={{ marginBottom: 8 }}>
              <Button type="primary" htmlType="submit" icon={<SearchOutlined />} loading={loading}>Search</Button>
            </Form.Item>
          </Form>
        </Card>

        {results !== null && (
          <Card style={{ borderRadius: 4 }}
            title={<Text strong style={{ fontSize: 14 }}>{results.length} result{results.length !== 1 ? 's' : ''} found</Text>}
            variant="borderless"
            styles={{ header: { borderBottom: 'none', paddingBottom: 0 } }}
          >
            <Table
              dataSource={results}
              columns={columns}
              rowKey="key"
              size="small"
              pagination={{ defaultPageSize: 20, showSizeChanger: true }}
              scroll={{ x: 1300 }}
              locale={{ emptyText: 'No transactions match your search criteria.' }}
            />
          </Card>
        )}
      </div>
    </>
  );
}
