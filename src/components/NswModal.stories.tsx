import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { NswModal } from './NswModal';
import { NswButton } from './NswButton';
import { NswInput } from './NswInput';
import { NswSelect } from './NswSelect';

const meta: Meta<typeof NswModal> = {
  title: 'NSW Components/Modal',
  component: NswModal,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
NSW DDS styled Modal dialog.

**Accessibility Features:**
- Focus trap (keyboard focus stays within modal)
- Focus returns to trigger element on close
- Escape key closes modal
- \`aria-modal="true"\` and \`role="dialog"\` (built into Ant Design)
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswModal>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <NswButton onClick={() => setOpen(true)}>Open Modal</NswButton>
        <NswModal
          title="Modal Title"
          open={open}
          onOk={() => setOpen(false)}
          onCancel={() => setOpen(false)}
        >
          <p>This is the modal content. Focus is trapped within this dialog.</p>
        </NswModal>
      </>
    );
  },
};

export const WithForm: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <NswButton onClick={() => setOpen(true)}>Add Transaction</NswButton>
        <NswModal
          title="Add New Transaction"
          open={open}
          onOk={() => setOpen(false)}
          onCancel={() => setOpen(false)}
          okText="Save"
          cancelText="Cancel"
        >
          <NswInput label="PRN" placeholder="Enter PRN" />
          <NswSelect
            label="Revenue Type"
            placeholder="Select type"
            options={[
              { value: 'payroll', label: 'Payroll Tax' },
              { value: 'land', label: 'Land Tax' },
            ]}
          />
          <NswInput label="Amount" placeholder="0.00" prefix="$" />
        </NswModal>
      </>
    );
  },
};

export const Confirmation: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <NswButton variant="danger" onClick={() => setOpen(true)}>Delete</NswButton>
        <NswModal
          title="Confirm Deletion"
          open={open}
          onOk={() => setOpen(false)}
          onCancel={() => setOpen(false)}
          okText="Delete"
          okButtonProps={{ danger: true }}
          cancelText="Cancel"
        >
          <p>Are you sure you want to delete this transaction? This action cannot be undone.</p>
        </NswModal>
      </>
    );
  },
};

export const LargeContent: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <NswButton onClick={() => setOpen(true)}>View Details</NswButton>
        <NswModal
          title="Transaction Details"
          open={open}
          onCancel={() => setOpen(false)}
          footer={<NswButton onClick={() => setOpen(false)}>Close</NswButton>}
          width={700}
        >
          <h4>Transaction Information</h4>
          <p>PRN: PRN-001234</p>
          <p>Amount: $1,250.00</p>
          <p>Date: 2026-02-01</p>
          <p>Status: Completed</p>
          <h4>Audit Trail</h4>
          <p>Created: 2026-02-01 09:15:00 by system</p>
          <p>Updated: 2026-02-01 09:16:30 by system</p>
          <p>Allocated: 2026-02-01 09:17:00 by system</p>
        </NswModal>
      </>
    );
  },
};
