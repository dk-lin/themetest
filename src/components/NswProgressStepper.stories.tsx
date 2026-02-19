import type { Meta, StoryObj } from '@storybook/react';
import { NswProgressStepper } from './NswProgressStepper';

const meta: Meta<typeof NswProgressStepper> = {
  title: 'NSW Components/Progress Stepper',
  component: NswProgressStepper,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswProgressStepper>;

export const Default: Story = {
  args: {
    current: 3,
    total: 5,
  },
};

export const FirstStep: Story = {
  args: {
    current: 1,
    total: 5,
  },
};

export const LastStep: Story = {
  args: {
    current: 5,
    total: 5,
  },
};

export const TwoSteps: Story = {
  args: {
    current: 1,
    total: 2,
  },
};

export const ManySteps: Story = {
  args: {
    current: 4,
    total: 8,
  },
};
