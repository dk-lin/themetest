import { Routes, Route, useLocation } from 'react-router-dom';
import { Typography, Card, Empty } from 'antd';
import { nswTokens } from '../theme';

const { Text } = Typography;

const pages = ['error-resolution', 'file-management', 'suspense-management'];

function Placeholder() {
  const { pathname } = useLocation();
  const name = pathname.split('/').pop() || 'Operations';
  return (
    <div style={{ padding: 24 }}>
      <div style={{ background: '#fff', padding: '16px 24px', marginBottom: 24, borderRadius: 4 }}>
        <Text type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>Payment integrator / Operations / </Text>
        <Text style={{ fontSize: nswTokens.typography.size.sm }}>{name.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</Text>
        <div style={{ marginTop: 8 }}><Text strong style={{ fontSize: nswTokens.typography.size.xl }}>{name.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</Text></div>
      </div>
      <Card style={{ borderRadius: 4 }}>
        <Empty description="This page is under development" />
      </Card>
    </div>
  );
}

export default function OperationsShell() {
  return (
    <Routes>
      {pages.map((p) => <Route key={p} path={p} element={<Placeholder />} />)}
      <Route path="*" element={<Placeholder />} />
    </Routes>
  );
}
