import type { Meta, StoryObj } from '@storybook/react';
import { NswBreadcrumb } from './NswBreadcrumb';

const meta: Meta<typeof NswBreadcrumb> = {
  title: 'NSW Components/Breadcrumb',
  component: NswBreadcrumb,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
NSW DDS styled Breadcrumb navigation.

**Accessibility Features:**
- Wrapped in \`<nav aria-label="Breadcrumb">\`
- Home icon has \`aria-label\`
- Links are keyboard accessible
        `,
      },
    },
  },
  argTypes: {
    showHome: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof NswBreadcrumb>;

export const Default: Story = {
  args: {
    items: [
      { href: '/transactions', title: 'Transactions' },
      { title: 'PRN-001234' },
    ],
  },
};

export const DeepNavigation: Story = {
  args: {
    items: [
      { href: '/admin', title: 'Administration' },
      { href: '/admin/users', title: 'Users' },
      { href: '/admin/users/123', title: 'John Smith' },
      { title: 'Edit Profile' },
    ],
  },
};

export const WithoutHome: Story = {
  args: {
    showHome: false,
    items: [
      { href: '/reports', title: 'Reports' },
      { title: 'Monthly Summary' },
    ],
  },
};

export const SingleLevel: Story = {
  args: {
    items: [
      { title: 'Dashboard' },
    ],
  },
};
