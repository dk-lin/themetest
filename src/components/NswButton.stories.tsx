import type { Meta, StoryObj } from '@storybook/react';
import { NswButton } from './NswButton';

const meta: Meta<typeof NswButton> = {
  title: 'NSW Components/Button',
  component: NswButton,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'danger', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['small', 'middle', 'large'],
    },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof NswButton>;

export const Primary: Story = {
  args: { variant: 'primary', children: 'Primary Button' },
};

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Secondary Button' },
};

export const Danger: Story = {
  args: { variant: 'danger', children: 'Danger Button' },
};

export const Ghost: Story = {
  args: { variant: 'ghost', children: 'Ghost Button' },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <NswButton variant="primary">Primary</NswButton>
      <NswButton variant="secondary">Secondary</NswButton>
      <NswButton variant="danger">Danger</NswButton>
      <NswButton variant="ghost">Ghost</NswButton>
    </div>
  ),
};
