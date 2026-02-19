import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { AppstoreOutlined, BarsOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { NswSegmented } from './NswSegmented';

const meta: Meta<typeof NswSegmented> = {
  title: 'Navigation/Segmented',
  component: NswSegmented,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'middle', 'large'],
    },
    block: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswSegmented>;

export const Default: Story = {
  args: {
    'aria-label': 'View options',
    options: ['Daily', 'Weekly', 'Monthly', 'Yearly'],
  },
};

export const WithDefaultValue: Story = {
  args: {
    'aria-label': 'Time period',
    options: ['Daily', 'Weekly', 'Monthly', 'Yearly'],
    defaultValue: 'Weekly',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <NswSegmented
        aria-label="Small segmented"
        size="small"
        options={['Option 1', 'Option 2', 'Option 3']}
      />
      <NswSegmented
        aria-label="Middle segmented"
        size="middle"
        options={['Option 1', 'Option 2', 'Option 3']}
      />
      <NswSegmented
        aria-label="Large segmented"
        size="large"
        options={['Option 1', 'Option 2', 'Option 3']}
      />
    </div>
  ),
};

export const Block: Story = {
  args: {
    'aria-label': 'Full width options',
    options: ['All', 'Pending', 'Completed', 'Failed'],
    block: true,
  },
};

export const WithIcons: Story = {
  args: {
    'aria-label': 'View mode',
    options: [
      { value: 'list', icon: <BarsOutlined /> },
      { value: 'kanban', icon: <AppstoreOutlined /> },
    ],
  },
};

export const WithLabelsAndIcons: Story = {
  args: {
    'aria-label': 'Display mode',
    options: [
      { label: 'List', value: 'list', icon: <UnorderedListOutlined /> },
      { label: 'Grid', value: 'grid', icon: <AppstoreOutlined /> },
    ],
  },
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState<string | number>('pending');
    
    return (
      <div>
        <NswSegmented
          aria-label="Payment status filter"
          options={[
            { label: 'All', value: 'all' },
            { label: 'Pending', value: 'pending' },
            { label: 'Completed', value: 'completed' },
            { label: 'Failed', value: 'failed' },
          ]}
          value={value}
          onChange={setValue}
        />
        <p style={{ marginTop: 16 }}>Selected: {value}</p>
      </div>
    );
  },
};

export const Disabled: Story = {
  args: {
    'aria-label': 'Disabled options',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Disabled', value: 'disabled', disabled: true },
      { label: 'Another', value: 'another' },
    ],
  },
};
