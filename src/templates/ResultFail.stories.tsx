import type { Meta, StoryObj } from '@storybook/react-vite';
import { Result } from 'antd';
import { NswButton } from '../components/NswButton';
import { NswAlert } from '../components/NswAlert';
import { PageShell } from './PageShell';

const Page = () => (
  <PageShell selectedKey="result-fail" breadcrumbs={['Home', 'Result', 'Fail']}>
    <Result
      status="error"
      title="Submission Failed"
      subTitle="Please review the errors below and try again."
      extra={<NswButton variant="primary">Try Again</NswButton>}
    />
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <NswAlert type="error" message="Validation Errors" description={
        <ul style={{ margin: '8px 0 0', paddingLeft: 20 }}>
          <li>ABN format is invalid — must be 11 digits</li>
          <li>Assessment amount must be greater than $0</li>
          <li>Assessment period end date cannot be in the future</li>
        </ul>
      } showIcon />
    </div>
  </PageShell>
);

const meta: Meta = { title: 'Page Templates/Result/Fail', tags: ['autodocs'], parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj = { render: () => <Page /> };
