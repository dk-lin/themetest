import { Routes, Route, useLocation } from 'react-router-dom';
import { NswCard as Card, NswEmpty as Empty } from '../../../src/components';
import PageHeader from '../components/PageHeader';
import { nswTokens } from '../theme';

function Placeholder() {
  const { pathname } = useLocation();
  const name = pathname.split('/').pop() || 'Operations';
  const title = name.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return (
    <>
      <PageHeader breadcrumb={`Payment integrator / Operations / ${title}`} title={title} />
      <div style={{ padding: nswTokens.spacing.lg }}>
        <Card style={{ borderRadius: nswTokens.borders.radius }}>
          <Empty description="This page is under development" />
        </Card>
      </div>
    </>
  );
}

const pages = ['error-resolution', 'file-management', 'suspense-management'];

export default function OperationsShell() {
  return (
    <Routes>
      {pages.map((p) => <Route key={p} path={p} element={<Placeholder />} />)}
      <Route path="*" element={<Placeholder />} />
    </Routes>
  );
}
