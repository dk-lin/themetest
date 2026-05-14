import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NswCard as Card, NswButton as Button, NswInput as Input, NswSpace as Space, NswText, NswTitle } from '../../../src/components';
import { LockOutlined, UserOutlined } from '../../../src/components';
import { useAuth } from '../auth';
import { nswTokens } from '../theme';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      login(email || 'John Smith');
      navigate('/status', { replace: true });
    }, 800);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: nswTokens.brand.dark, padding: '8px 16px' }}>
        <NswText style={{ color: '#fff', fontSize: 12 }}>A NSW Government website</NswText>
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F5F5F5' }}>
        <Card style={{ width: 400, borderRadius: nswTokens.borders.radius }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <LockOutlined style={{ fontSize: 48, color: nswTokens.brand.dark, marginBottom: 16 }} />
            <NswTitle level={3} style={{ margin: 0, color: nswTokens.brand.dark }}>Payment Integrator</NswTitle>
            <NswText type="secondary">Sign in with your NSW Government account</NswText>
          </div>
          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
            <Input
              size="large"
              prefix={<UserOutlined />}
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onPressEnter={handleLogin}
            />
            <Input.Password
              size="large"
              prefix={<LockOutlined />}
              placeholder="Password"
              defaultValue="••••••••"
              onPressEnter={handleLogin}
            />
            <Button type="primary" size="large" block loading={loading} onClick={handleLogin}>
              Sign in with OAuth
            </Button>
            <NswText type="secondary" style={{ fontSize: 12, display: 'block', textAlign: 'center' }}>
              This is a mock login for usability testing purposes only.
            </NswText>
          </Space>
        </Card>
      </div>
    </div>
  );
}
