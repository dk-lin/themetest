import type { Meta, StoryObj } from '@storybook/react';
import { NswInput } from './NswInput';
import { UserOutlined } from '@ant-design/icons';

const meta: Meta<typeof NswInput> = {
  title: 'NSW Components/Input',
  component: NswInput,
  tags: ['autodocs'],
  argTypes: {
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof NswInput>;

export const Default: Story = {
  args: { placeholder: 'Enter your name' },
};

export const WithPlaceholder: Story = {
  args: { placeholder: 'name@example.com' },
};

export const Disabled: Story = {
  args: { placeholder: 'Disabled input', disabled: true },
};

export const WithPrefix: Story = {
  args: { placeholder: 'Enter username', prefix: <UserOutlined /> },
};
