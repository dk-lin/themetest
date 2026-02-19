import type { Meta, StoryObj } from '@storybook/react';
import { NswAlert } from './NswAlert';

const meta: Meta<typeof NswAlert> = {
  title: 'NSW Components/Alert',
  component: NswAlert,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
NSW DDS styled Alert with mandatory icon display.

**Accessibility Features:**
- Always shows icon (never relies on color alone)
- Uses semantic \`role="alert"\` (built into Ant Design)
- Closable alerts announce dismissal to screen readers
        `,
      },
    },
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
    },
    message: { control: 'text' },
    description: { control: 'text' },
    closable: { control: 'boolean' },
    banner: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof NswAlert>;

export const Success: Story = {
  args: {
    type: 'success',
    message: 'Payment processed successfully',
  },
};

export const Error: Story = {
  args: {
    type: 'error',
    message: 'Payment failed',
    description: 'The transaction could not be completed. Please try again or contact support.',
  },
};

export const Warning: Story = {
  args: {
    type: 'warning',
    message: 'Action required',
    description: 'Some transactions require manual review before processing.',
  },
};

export const Info: Story = {
  args: {
    type: 'info',
    message: 'System maintenance scheduled',
    description: 'The system will be unavailable on Sunday 10pm-2am for scheduled maintenance.',
  },
};

export const Closable: Story = {
  args: {
    type: 'info',
    message: 'Tip: You can filter by date range',
    closable: true,
  },
};

export const Banner: Story = {
  args: {
    type: 'warning',
    message: 'System operating in read-only mode',
    banner: true,
  },
};

export const AllTypes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <NswAlert type="success" message="Success: Operation completed" />
      <NswAlert type="info" message="Info: New features available" />
      <NswAlert type="warning" message="Warning: Please review before submitting" />
      <NswAlert type="error" message="Error: Unable to process request" />
    </div>
  ),
};

export const WithDescriptions: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <NswAlert
        type="success"
        message="File uploaded successfully"
        description="Your CAF file has been processed. 1,234 transactions imported."
      />
      <NswAlert
        type="error"
        message="Import failed"
        description="The file format is invalid. Please ensure you're uploading a valid CAF file."
        closable
      />
    </div>
  ),
};
