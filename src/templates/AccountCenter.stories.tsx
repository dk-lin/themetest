import type { Meta, StoryObj } from '@storybook/react-vite';
import { Row, Col, Card } from 'antd';
import { NswAvatar } from '../components/NswAvatar';
import { NswTabs } from '../components/NswTabs';
import { NswTimeline } from '../components/NswTimeline';
import { NswProgress } from '../components/NswProgress';
import { NswTag } from '../components/NswTag';
import { nswTokens } from '../theme';
import { PageShell } from './PageShell';

const Page = () => (
  <PageShell selectedKey="account-center" breadcrumbs={['Home', 'Account', 'Center']}>
    <Row gutter={24}>
      <Col xs={24} lg={8}>
        <Card>
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <NswAvatar size={96} alt="Jane Smith" style={{ background: nswTokens.brand.dark, fontSize: 36 }}>JS</NswAvatar>
            <h2 style={{ margin: '16px 0 4px', color: nswTokens.grey['01'] }}>Jane Smith</h2>
            <p style={{ color: nswTokens.grey['02'], margin: 0 }}>Senior Assessment Officer</p>
            <p style={{ color: nswTokens.grey['02'], margin: '4px 0 16px' }}>Payroll Tax Division</p>
            <div><NswTag>Assessments</NswTag><NswTag>Compliance</NswTag><NswTag>Audit</NswTag></div>
          </div>
        </Card>
      </Col>
      <Col xs={24} lg={16}>
        <Card>
          <NswTabs items={[
            { key: 'activity', label: 'Activity', children: (
              <NswTimeline items={[
                { children: 'Completed assessment ASS-2026-005', color: 'green' },
                { children: 'Reviewed compliance report for Q4 2025', color: 'blue' },
                { children: 'Updated taxpayer record — Harbour Corp', color: 'blue' },
                { children: 'Submitted monthly summary report', color: 'green' },
                { children: 'Attended payroll tax policy briefing', color: 'grey' },
              ]} />
            )},
            { key: 'projects', label: 'Projects', children: (
              <Row gutter={[16, 16]}>
                {[{ title: 'Q1 Assessments', pct: 85 }, { title: 'Compliance Audit', pct: 40 }, { title: 'Process Review', pct: 60 }].map(p => (
                  <Col xs={24} sm={8} key={p.title}>
                    <Card size="small"><h4 style={{ color: nswTokens.grey['01'] }}>{p.title}</h4><NswProgress percent={p.pct} /></Card>
                  </Col>
                ))}
              </Row>
            )},
          ]} />
        </Card>
      </Col>
    </Row>
  </PageShell>
);

const meta: Meta = { title: 'Page Templates/Account/Center', tags: ['autodocs'], parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj = { render: () => <Page /> };
