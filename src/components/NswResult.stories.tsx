import type { Meta, StoryObj } from '@storybook/react-vite';
import { NswResult } from './NswResult';
import { NswButton } from './NswButton';

const meta: Meta<typeof NswResult> = {
  title: 'Feedback/Result',
  component: NswResult,
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      options: ['success', 'error', 'info', 'warning', '404', '403', '500'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswResult>;

export const Success: Story = {
  args: {
    'aria-label': 'Success result',
    status: 'success',
    title: 'Payment Successfully Processed',
    subTitle: 'Transaction ID: 2024-0115-001234. The payment has been allocated to the correct account.',
    extra: [
      <NswButton key="view" variant="primary" aria-label="View details">
        View Details
      </NswButton>,
      <NswButton key="new" aria-label="Process another">
        Process Another
      </NswButton>,
    ],
  },
};

export const Error: Story = {
  args: {
    'aria-label': 'Error result',
    status: 'error',
    title: 'Payment Processing Failed',
    subTitle: 'Please check the payment details and try again. Error code: ERR-4001',
    extra: [
      <NswButton key="retry" variant="primary" aria-label="Retry">
        Retry
      </NswButton>,
      <NswButton key="support" aria-label="Contact support">
        Contact Support
      </NswButton>,
    ],
  },
};

export const Warning: Story = {
  args: {
    'aria-label': 'Warning result',
    status: 'warning',
    title: 'Payment Requires Review',
    subTitle: 'This payment has been flagged for manual review due to amount threshold.',
    extra: [
      <NswButton key="review" variant="primary" aria-label="Review now">
        Review Now
      </NswButton>,
    ],
  },
};

export const Info: Story = {
  args: {
    'aria-label': 'Info result',
    status: 'info',
    title: 'File Import In Progress',
    subTitle: 'Your file is being processed. This may take a few minutes.',
  },
};

export const NotFound: Story = {
  args: {
    'aria-label': 'Not found result',
    status: '404',
    title: 'Page Not Found',
    subTitle: 'Sorry, the page you visited does not exist.',
    extra: [
      <NswButton key="home" variant="primary" aria-label="Go home">
        Back to Home
      </NswButton>,
    ],
  },
};

export const Forbidden: Story = {
  args: {
    'aria-label': 'Forbidden result',
    status: '403',
    title: 'Access Denied',
    subTitle: 'Sorry, you do not have permission to access this page.',
    extra: [
      <NswButton key="home" variant="primary" aria-label="Go home">
        Back to Home
      </NswButton>,
      <NswButton key="login" aria-label="Login">
        Login with Different Account
      </NswButton>,
    ],
  },
};

export const ServerError: Story = {
  args: {
    'aria-label': 'Server error result',
    status: '500',
    title: 'Server Error',
    subTitle: 'Sorry, something went wrong on our end. Please try again later.',
    extra: [
      <NswButton key="retry" variant="primary" aria-label="Retry">
        Retry
      </NswButton>,
    ],
  },
};
