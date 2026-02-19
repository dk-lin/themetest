import type { Meta, StoryObj } from '@storybook/react';
import { NswSwitch } from './NswSwitch';

const meta: Meta<typeof NswSwitch> = {
  title: 'NSW Components/Switch',
  component: NswSwitch,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswSwitch>;

export const Default: Story = {
  args: { label: 'Enable notifications' },
};

export const Checked: Story = {
  args: { label: 'Auto-save enabled', defaultChecked: true },
};

export const WithHelper: Story = {
  args: { label: 'Dark mode', helperText: 'Switch between light and dark themes' },
};

export const Disabled: Story = {
  args: { label: 'Premium feature', disabled: true, helperText: 'Upgrade to enable' },
};

export const Loading: Story = {
  args: { label: 'Processing', loading: true },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <NswSwitch label="Default off" />
      <NswSwitch label="Default on" defaultChecked />
      <NswSwitch label="With helper" helperText="Additional context" />
      <NswSwitch label="Disabled" disabled />
      <NswSwitch label="Loading" loading />
    </div>
  ),
};
