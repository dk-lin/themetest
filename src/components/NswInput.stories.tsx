import type { Meta, StoryObj } from '@storybook/react';
import { NswInput } from './NswInput';
import { UserOutlined } from '@ant-design/icons';

const meta: Meta<typeof NswInput> = {
  title: 'NSW Components/Input',
  component: NswInput,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    helperText: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof NswInput>;

export const Default: Story = {
  args: { label: 'Full Name', placeholder: 'Enter your name' },
};

export const WithHelperText: Story = {
  args: { label: 'Email', placeholder: 'name@example.com', helperText: 'We will not share your email' },
};

export const WithError: Story = {
  args: { label: 'Email', placeholder: 'name@example.com', error: 'Please enter a valid email' },
};

export const WithPrefix: Story = {
  args: { label: 'Username', placeholder: 'Enter username', prefix: <UserOutlined /> },
};
