import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { NswDrawer } from './NswDrawer';
import { NswButton } from './NswButton';
import { NswInput } from './NswInput';

const meta: Meta<typeof NswDrawer> = {
  title: 'NSW Components/Drawer',
  component: NswDrawer,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswDrawer>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <NswButton onClick={() => setOpen(true)}>Open Drawer</NswButton>
        <NswDrawer title="Drawer Title" open={open} onClose={() => setOpen(false)}>
          <p>Drawer content goes here.</p>
        </NswDrawer>
      </>
    );
  },
};

export const FromLeft: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <NswButton onClick={() => setOpen(true)}>Open Left Drawer</NswButton>
        <NswDrawer title="Left Drawer" placement="left" open={open} onClose={() => setOpen(false)}>
          <p>Content from the left side.</p>
        </NswDrawer>
      </>
    );
  },
};

export const WithForm: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <NswButton onClick={() => setOpen(true)}>Edit Details</NswButton>
        <NswDrawer
          title="Edit Transaction"
          open={open}
          onClose={() => setOpen(false)}
          extra={<NswButton variant="primary" onClick={() => setOpen(false)}>Save</NswButton>}
        >
          <NswInput label="PRN" placeholder="Enter PRN" />
          <NswInput label="Amount" placeholder="0.00" prefix="$" />
        </NswDrawer>
      </>
    );
  },
};

export const LargeWidth: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <NswButton onClick={() => setOpen(true)}>Open Wide Drawer</NswButton>
        <NswDrawer title="Transaction Details" width={600} open={open} onClose={() => setOpen(false)}>
          <p>This drawer is 600px wide for more content.</p>
        </NswDrawer>
      </>
    );
  },
};
