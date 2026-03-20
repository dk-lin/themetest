import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Row, Col, Card, Form, Input, Menu } from 'antd';
import { UserOutlined, LockOutlined, BellOutlined } from '@ant-design/icons';
import { NswButton } from '../components/NswButton';
import { nswTokens } from '../theme';
import { PageShell } from './PageShell';

const sections: Record<string, React.ReactNode> = {
  basic: (
    <Form layout="vertical" style={{ maxWidth: 480 }}>
      <Form.Item label="Name" name="name" initialValue="Jane Smith"><Input /></Form.Item>
      <Form.Item label="Email" name="email" initialValue="jane.smith@revenue.nsw.gov.au"><Input /></Form.Item>
      <Form.Item label="Phone" name="phone" initialValue="+61 2 9000 0000"><Input /></Form.Item>
      <Form.Item label="Bio" name="bio" initialValue="Senior Assessment Officer, Payroll Tax Division"><Input.TextArea rows={3} /></Form.Item>
      <NswButton variant="primary">Save</NswButton>
    </Form>
  ),
  security: (
    <Form layout="vertical" style={{ maxWidth: 480 }}>
      <Form.Item label="Current Password" name="current"><Input.Password /></Form.Item>
      <Form.Item label="New Password" name="new"><Input.Password /></Form.Item>
      <Form.Item label="Confirm Password" name="confirm"><Input.Password /></Form.Item>
      <NswButton variant="primary">Update Password</NswButton>
    </Form>
  ),
  notifications: (
    <div style={{ maxWidth: 480 }}>
      <p style={{ color: nswTokens.grey['02'] }}>Notification preferences are managed through your department's IT portal.</p>
      <NswButton variant="secondary">Open IT Portal</NswButton>
    </div>
  ),
};

const Page = () => {
  const [tab, setTab] = useState('basic');
  return (
    <PageShell selectedKey="account-settings" breadcrumbs={['Home', 'Account', 'Settings']}>
      <Card>
        <Row gutter={24}>
          <Col xs={24} sm={6}>
            <Menu
              mode="inline"
              selectedKeys={[tab]}
              onClick={e => setTab(e.key)}
              style={{ borderRight: 0 }}
              items={[
                { key: 'basic', icon: <UserOutlined />, label: 'Basic Settings' },
                { key: 'security', icon: <LockOutlined />, label: 'Security' },
                { key: 'notifications', icon: <BellOutlined />, label: 'Notifications' },
              ]}
            />
          </Col>
          <Col xs={24} sm={18}>
            <h3 style={{ marginTop: 0, color: nswTokens.grey['01'] }}>
              {tab === 'basic' ? 'Basic Settings' : tab === 'security' ? 'Security' : 'Notifications'}
            </h3>
            {sections[tab]}
          </Col>
        </Row>
      </Card>
    </PageShell>
  );
};

const meta: Meta = { title: 'Page Templates/Account/Settings', tags: ['autodocs'], parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj = { render: () => <Page /> };
