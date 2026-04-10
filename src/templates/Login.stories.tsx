import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { NswCard } from '../components/NswCard';
import { NswButton } from '../components/NswButton';
import { NswInput } from '../components/NswInput';
import { NswTitle, NswText } from '../components/NswTypography';
import { NswSpace } from '../components/NswSpace';
import { nswTokens } from '../theme';

function LoginPage() {
  const [loading, setLoading] = useState(false);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: nswTokens.brand.dark, padding: '8px 16px' }}>
        <NswText style={{ color: nswTokens.grey.white, fontSize: 12, lineHeight: '18px' }}>A NSW Government website</NswText>
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F5F5F5' }}>
        <NswCard style={{ width: 400, borderRadius: nswTokens.borders.radius }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <LockOutlined style={{ fontSize: 48, color: nswTokens.brand.dark, marginBottom: 16 }} />
            <NswTitle level={3} style={{ margin: 0, color: nswTokens.brand.dark }}>Payment Integrator</NswTitle>
            <NswText type="secondary">Sign in with your NSW Government account</NswText>
          </div>
          <NswSpace direction="vertical" size="middle" style={{ width: '100%' }}>
            <NswInput label="Email" size="large" prefix={<UserOutlined />} placeholder="Email address" defaultValue="demo@revenue.nsw.gov.au" />
            <NswInput label="Password" type="password" size="large" prefix={<LockOutlined />} placeholder="Password" defaultValue="password123" />
            <NswButton variant="primary" size="large" block loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1500); }}>
              Sign in with OAuth
            </NswButton>
            <NswText type="secondary" style={{ fontSize: 12, display: 'block', textAlign: 'center' }}>
              This is a mock login for usability testing purposes only.
            </NswText>
          </NswSpace>
        </NswCard>
      </div>
    </div>
  );
}

const meta: Meta = {
  title: 'Payment Integrator Demo/Login',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const Default: StoryObj = { render: () => <LoginPage /> };
