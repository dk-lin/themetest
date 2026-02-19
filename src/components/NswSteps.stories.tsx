import type { Meta, StoryObj } from '@storybook/react';
import { NswSteps } from './NswSteps';

const meta: Meta<typeof NswSteps> = {
  title: 'NSW Components/Steps',
  component: NswSteps,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswSteps>;

export const Default: Story = {
  args: {
    current: 1,
    items: [
      { title: 'Upload File', description: 'Select CAF file' },
      { title: 'Validate', description: 'Check file format' },
      { title: 'Process', description: 'Import transactions' },
      { title: 'Complete', description: 'Review results' },
    ],
  },
};

export const Small: Story = {
  args: {
    size: 'small',
    current: 2,
    items: [
      { title: 'Step 1' },
      { title: 'Step 2' },
      { title: 'Step 3' },
    ],
  },
};

export const Vertical: Story = {
  args: {
    direction: 'vertical',
    current: 1,
    items: [
      { title: 'Login', description: 'Sign in to your account' },
      { title: 'Verification', description: 'Verify your identity' },
      { title: 'Complete', description: 'Access granted' },
    ],
  },
};

export const WithError: Story = {
  args: {
    current: 1,
    status: 'error',
    items: [
      { title: 'Upload', description: 'Complete' },
      { title: 'Validate', description: 'Error found' },
      { title: 'Process', description: 'Waiting' },
    ],
  },
};

export const Navigation: Story = {
  args: {
    type: 'navigation',
    current: 1,
    items: [
      { title: 'Step 1', status: 'finish' },
      { title: 'Step 2', status: 'process' },
      { title: 'Step 3', status: 'wait' },
    ],
  },
};
