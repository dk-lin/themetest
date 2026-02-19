import type { Meta, StoryObj } from '@storybook/react';
import { NswPagination } from './NswPagination';

const meta: Meta<typeof NswPagination> = {
  title: 'NSW Components/Pagination',
  component: NswPagination,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
NSW DDS styled Pagination with sensible defaults.

**Accessibility Features:**
- Keyboard navigable
- Clear "X of Y items" text for context
- Page size selector for user control
        `,
      },
    },
  },
  argTypes: {
    total: { control: 'number' },
    pageSize: { control: 'number' },
    current: { control: 'number' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof NswPagination>;

export const Default: Story = {
  args: {
    total: 85,
    pageSize: 10,
    current: 1,
  },
};

export const ManyPages: Story = {
  args: {
    total: 500,
    pageSize: 10,
    current: 25,
  },
};

export const FewItems: Story = {
  args: {
    total: 15,
    pageSize: 10,
    current: 1,
  },
};

export const Disabled: Story = {
  args: {
    total: 85,
    pageSize: 10,
    current: 1,
    disabled: true,
  },
};

export const Simple: Story = {
  args: {
    total: 50,
    simple: true,
  },
};
