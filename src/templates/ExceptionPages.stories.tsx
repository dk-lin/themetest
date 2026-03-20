import type { Meta, StoryObj } from '@storybook/react-vite';
import { Result } from 'antd';
import { NswButton } from '../components/NswButton';
import { PageShell } from './PageShell';

const E403 = () => (
  <PageShell selectedKey="home" breadcrumbs={['Home', 'Exception', '403']}>
    <Result status="403" title="403" subTitle="Sorry, you are not authorised to access this page." extra={<NswButton variant="primary">Back Home</NswButton>} />
  </PageShell>
);
const E404 = () => (
  <PageShell selectedKey="home" breadcrumbs={['Home', 'Exception', '404']}>
    <Result status="404" title="404" subTitle="Sorry, the page you visited does not exist." extra={<NswButton variant="primary">Back Home</NswButton>} />
  </PageShell>
);
const E500 = () => (
  <PageShell selectedKey="home" breadcrumbs={['Home', 'Exception', '500']}>
    <Result status="500" title="500" subTitle="Sorry, something went wrong on the server." extra={<NswButton variant="primary">Back Home</NswButton>} />
  </PageShell>
);

const meta: Meta = { title: 'Page Templates/Exception', tags: ['autodocs'], parameters: { layout: 'fullscreen' } };
export default meta;
export const Forbidden: StoryObj = { render: () => <E403 /> };
export const NotFound: StoryObj = { render: () => <E404 /> };
export const ServerError: StoryObj = { render: () => <E500 /> };
