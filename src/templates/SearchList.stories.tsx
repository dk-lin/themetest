import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Input, Row, Col, Card } from 'antd';
import { NswTabs } from '../components/NswTabs';
import { NswList } from '../components/NswList';
import { NswTag } from '../components/NswTag';
import { NswAvatar } from '../components/NswAvatar';
import { NswProgress } from '../components/NswProgress';
import { NswButton } from '../components/NswButton';
import { NswPagination } from '../components/NswPagination';
import { nswTokens } from '../theme';
import { PageShell } from './PageShell';

const articles = [
  { id: '1', title: 'Payroll Tax Compliance Update Q1 2026', desc: 'New thresholds and reporting requirements for NSW employers effective 1 July.', tags: ['Policy', 'Payroll Tax'] },
  { id: '2', title: 'Land Tax Assessment Process Changes', desc: 'Streamlined assessment workflow reduces processing time by 40%.', tags: ['Process', 'Land Tax'] },
  { id: '3', title: 'Digital Lodgement Portal Launch', desc: 'Self-service portal now available for all revenue types.', tags: ['Technology', 'Launch'] },
  { id: '4', title: 'Stamp Duty Concession Review', desc: 'Annual review of first home buyer concession thresholds.', tags: ['Policy', 'Stamp Duty'] },
];
const projects = [
  { id: '1', title: 'PSL-UI Migration', desc: 'Migrate legacy payment system to React', pct: 72 },
  { id: '2', title: 'EPS Integration', desc: 'Electronic payment service API integration', pct: 45 },
  { id: '3', title: 'Data Warehouse', desc: 'Centralised reporting data warehouse', pct: 88 },
  { id: '4', title: 'Mobile Portal', desc: 'Taxpayer mobile self-service app', pct: 15 },
];
const apps = [
  { id: '1', title: 'Revenue Portal', desc: 'Taxpayer self-service', initials: 'RP' },
  { id: '2', title: 'Assessment Engine', desc: 'Automated assessment processing', initials: 'AE' },
  { id: '3', title: 'Payment Gateway', desc: 'Multi-channel payment processing', initials: 'PG' },
  { id: '4', title: 'Compliance Monitor', desc: 'Real-time compliance tracking', initials: 'CM' },
];

const Page = () => {
  const [search, setSearch] = useState('');
  return (
    <PageShell selectedKey="list-search" breadcrumbs={['Home', 'List', 'Search']}>
      <Card style={{ marginBottom: 16 }}>
        <Input.Search placeholder="Search articles, projects, applications..." value={search} onChange={e => setSearch(e.target.value)} enterButton size="large" />
      </Card>
      <Card>
        <NswTabs items={[
          { key: 'articles', label: 'Articles', children: (
            <NswList dataSource={articles} renderItem={a => (
              <NswList.Item key={a.id}>
                <NswList.Item.Meta
                  avatar={<NswAvatar alt={a.title} style={{ background: nswTokens.brand.dark }}>{a.title[0]}</NswAvatar>}
                  title={<span style={{ color: nswTokens.grey['01'] }}>{a.title}</span>}
                  description={<>{a.desc} <span style={{ marginLeft: 8 }}>{a.tags.map(t => <NswTag key={t}>{t}</NswTag>)}</span></>}
                />
              </NswList.Item>
            )} />
          )},
          { key: 'projects', label: 'Projects', children: (
            <Row gutter={[16, 16]}>{projects.map(p => (
              <Col xs={24} sm={12} lg={6} key={p.id}>
                <Card hoverable><h4 style={{ color: nswTokens.grey['01'] }}>{p.title}</h4><p style={{ color: nswTokens.grey['02'], fontSize: 13 }}>{p.desc}</p><NswProgress percent={p.pct} /></Card>
              </Col>
            ))}</Row>
          )},
          { key: 'apps', label: 'Applications', children: (
            <Row gutter={[16, 16]}>{apps.map(a => (
              <Col xs={24} sm={12} lg={6} key={a.id}>
                <Card hoverable>
                  <div style={{ textAlign: 'center', marginBottom: 12 }}><NswAvatar size={48} alt={a.title} style={{ background: nswTokens.brand.supplementary }}>{a.initials}</NswAvatar></div>
                  <h4 style={{ textAlign: 'center', color: nswTokens.grey['01'] }}>{a.title}</h4>
                  <p style={{ textAlign: 'center', color: nswTokens.grey['02'], fontSize: 13 }}>{a.desc}</p>
                  <div style={{ textAlign: 'center' }}><NswButton variant="ghost" size="small">Open</NswButton></div>
                </Card>
              </Col>
            ))}</Row>
          )},
        ]} />
      </Card>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
        <NswPagination total={20} pageSize={4} />
      </div>
    </PageShell>
  );
};

const meta: Meta = { title: 'Page Templates/List/Search', tags: ['autodocs'], parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj = { render: () => <Page /> };
