import type { Meta, StoryObj } from '@storybook/react';
import { NswPopconfirm } from './NswPopconfirm';
import { NswButton } from './NswButton';

const meta: Meta<typeof NswPopconfirm> = {
  title: 'NSW Components/Popconfirm',
  component: NswPopconfirm,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswPopconfirm>;

export const Default: Story = {
  render: () => (
    <NswPopconfirm title="Are you sure?" onConfirm={() => console.log('Confirmed')}>
      <NswButton>Click me</NswButton>
    </NswPopconfirm>
  ),
};

export const Delete: Story = {
  render: () => (
    <NswPopconfirm
      title="Delete this transaction?"
      description="This action cannot be undone."
      okText="Delete"
      okButtonProps={{ danger: true }}
      onConfirm={() => console.log('Deleted')}
    >
      <NswButton variant="danger">Delete</NswButton>
    </NswPopconfirm>
  ),
};

export const WithDescription: Story = {
  render: () => (
    <NswPopconfirm
      title="Submit for approval?"
      description="Once submitted, you cannot make further changes."
      onConfirm={() => console.log('Submitted')}
    >
      <NswButton variant="primary">Submit</NswButton>
    </NswPopconfirm>
  ),
};
