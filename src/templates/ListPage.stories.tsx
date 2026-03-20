import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { SearchOutlined, AppstoreOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { Card, Row, Col, Input, Select, Empty } from 'antd';
import { NswTag } from '../components/NswTag';
import { NswPagination } from '../components/NswPagination';
import { NswSegmented } from '../components/NswSegmented';
import { StatusBadge } from '../components/StatusBadge';
import { NswList } from '../components/NswList';
import { nswTokens } from '../theme';
import { PageShell } from './PageShell';

type Taxpayer = { id: string; name: string; abn: string; type: 'Company' | 'Trust' | 'Individual'; status: 'Active' | 'Suspended' | 'Closed'; assessments: number; outstanding: number };

const allData: Taxpayer[] = [
  { id: '1', name: 'Acme Holdings Pty Ltd', abn: '12 345 678 901', type: 'Company', status: 'Active', assessments: 14, outstanding: 24500 },
  { id: '2', name: 'Harbour Corp', abn: '23 456 789 012', type: 'Company', status: 'Active', assessments: 8, outstanding: 18900 },
  { id: '3', name: 'Metro Developments', abn: '34 567 890 123', type: 'Trust', status: 'Suspended', assessments: 3, outstanding: 67200 },
  { id: '4', name: 'Coastal Logistics', abn: '45 678 901 234', type: 'Company', status: 'Active', assessments: 22, outstanding: 0 },
  { id: '5', name: 'Summit Finance Group', abn: '56 789 012 345', type: 'Trust', status: 'Active', assessments: 11, outstanding: 55800 },
  { id: '6', name: 'Greenfield Estates', abn: '67 890 123 456', type: 'Company', status: 'Closed', assessments: 5, outstanding: 0 },
  { id: '7', name: 'Pacific Trading Co', abn: '78 901 234 567', type: 'Company', status: 'Active', assessments: 9, outstanding: 12300 },
  { id: '8', name: 'Northern Resources', abn: '89 012 345 678', type: 'Individual', status: 'Active', assessments: 2, outstanding: 4100 },
];

const statusMap: Record<string, 'success' | 'error' | 'pending'> = { Active: 'success', Suspended: 'error', Closed: 'pending' };

const ListPage = () => {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string | undefined>();
  const [view, setView] = useState<string | number>('grid');

  const filtered = allData.filter(t => {
    const matchesSearch = !search || t.name.toLowerCase().includes(search.toLowerCase()) || t.abn.includes(search);
    const matchesType = !typeFilter || t.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const renderCard = (item: Taxpayer) => (
    <Card hoverable size="small" style={{ height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <strong style={{ color: nswTokens.grey['01'] }}>{item.name}</strong>
        <StatusBadge type={statusMap[item.status]}>{item.status}</StatusBadge>
      </div>
      <div style={{ color: nswTokens.grey['02'], fontSize: 13, marginBottom: 12 }}>ABN: {item.abn}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
        <NswTag>{item.type}</NswTag>
        <span style={{ color: nswTokens.grey['02'] }}>{item.assessments} assessments</span>
        {item.outstanding > 0 && <span style={{ color: nswTokens.status.error }}>${item.outstanding.toLocaleString('en-AU')} owing</span>}
      </div>
    </Card>
  );

  return (
    <PageShell selectedKey="list-card" breadcrumbs={['Home', 'List', 'Card List']}>
      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <Input prefix={<SearchOutlined />} placeholder="Search by name or ABN" value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 300 }} allowClear />
          <Select placeholder="Entity type" value={typeFilter} onChange={setTypeFilter} allowClear style={{ width: 160 }} options={[{ value: 'Company' }, { value: 'Trust' }, { value: 'Individual' }]} />
          <div style={{ marginLeft: 'auto' }}>
            <NswSegmented aria-label="View mode" value={view} onChange={setView} options={[{ value: 'grid', icon: <AppstoreOutlined /> }, { value: 'list', icon: <UnorderedListOutlined /> }]} />
          </div>
        </div>
      </Card>
      {filtered.length === 0 ? <Empty description="No taxpayers match your filters" /> : view === 'grid' ? (
        <Row gutter={[16, 16]}>{filtered.map(item => <Col xs={24} sm={12} lg={8} key={item.id}>{renderCard(item)}</Col>)}</Row>
      ) : (
        <NswList dataSource={filtered} renderItem={item => (
          <NswList.Item key={item.id}>
            <NswList.Item.Meta title={<span style={{ color: nswTokens.grey['01'] }}>{item.name} <StatusBadge type={statusMap[item.status]}>{item.status}</StatusBadge></span>} description={`ABN: ${item.abn} · ${item.type} · ${item.assessments} assessments`} />
            {item.outstanding > 0 && <span style={{ color: nswTokens.status.error }}>${item.outstanding.toLocaleString('en-AU')} owing</span>}
          </NswList.Item>
        )} />
      )}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
        <NswPagination total={filtered.length} pageSize={6} showSizeChanger showTotal={(total) => `${total} taxpayers`} />
      </div>
    </PageShell>
  );
};

const meta: Meta = {
  title: 'Page Templates/List/Card List',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Filterable card/list page with search, view toggle, and pagination.' } } },
};
export default meta;
export const Default: StoryObj = { render: () => <ListPage /> };
