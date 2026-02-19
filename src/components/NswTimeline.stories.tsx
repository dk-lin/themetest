import type { Meta, StoryObj } from '@storybook/react';
import { NswTimeline } from './NswTimeline';
import { CheckCircleOutlined, ClockCircleOutlined, SyncOutlined } from '@ant-design/icons';

const meta: Meta<typeof NswTimeline> = {
  title: 'NSW Components/Timeline',
  component: NswTimeline,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswTimeline>;

export const Default: Story = {
  args: {
    items: [
      { children: 'File uploaded - 9:00 AM' },
      { children: 'Validation started - 9:01 AM' },
      { children: 'Processing complete - 9:05 AM' },
      { children: 'Export ready - 9:06 AM' },
    ],
  },
};

export const WithColors: Story = {
  args: {
    items: [
      { color: 'green', children: 'Payment received' },
      { color: 'green', children: 'Validation passed' },
      { color: 'blue', children: 'Processing' },
      { color: 'gray', children: 'Pending export' },
    ],
  },
};

export const WithIcons: Story = {
  args: {
    items: [
      { dot: <CheckCircleOutlined style={{ color: '#008A07' }} />, children: 'Completed' },
      { dot: <SyncOutlined spin style={{ color: '#146CFD' }} />, children: 'In progress' },
      { dot: <ClockCircleOutlined style={{ color: '#495054' }} />, children: 'Pending' },
    ],
  },
};

export const Alternate: Story = {
  args: {
    mode: 'alternate',
    items: [
      { children: 'Step 1', label: '2026-02-01' },
      { children: 'Step 2', label: '2026-02-02' },
      { children: 'Step 3', label: '2026-02-03' },
      { children: 'Step 4', label: '2026-02-04' },
    ],
  },
};

export const AuditTrail: Story = {
  args: {
    items: [
      { color: 'green', children: 'Created by system - 2026-02-01 09:00:00' },
      { color: 'blue', children: 'Updated by john.smith - 2026-02-01 10:30:00' },
      { color: 'blue', children: 'Approved by manager - 2026-02-01 14:00:00' },
      { color: 'green', children: 'Exported to MARS - 2026-02-01 15:00:00' },
    ],
  },
};
