import type { Meta, StoryObj } from '@storybook/react';
import { NswButton } from './NswButton';

const meta: Meta<typeof NswButton> = {
  title: 'NSW Components/Button',
  component: NswButton,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['primary', 'default', 'dashed', 'text', 'link'],
    },
    size: {
      control: 'select',
      options: ['small', 'middle', 'large'],
    },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    danger: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof NswButton>;

export const Primary: Story = {
  args: { type: 'primary', children: 'Primary Button' },
};

export const Secondary: Story = {
  args: { type: 'default', children: 'Secondary Button' },
};

export const Danger: Story = {
  args: { danger: true, children: 'Danger Button' },
};

export const Ghost: Story = {
  args: { type: 'text', children: 'Ghost Button' },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <NswButton type="primary">Primary</NswButton>
      <NswButton type="default">Secondary</NswButton>
      <NswButton danger>Danger</NswButton>
      <NswButton type="text">Ghost</NswButton>
    </div>
  ),
};
