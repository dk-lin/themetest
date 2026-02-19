import type { Meta, StoryObj } from '@storybook/react';
import { NswCollapse } from './NswCollapse';

const meta: Meta<typeof NswCollapse> = {
  title: 'NSW Components/Collapse',
  component: NswCollapse,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswCollapse>;

export const Default: Story = {
  args: {
    items: [
      { key: '1', label: 'What is Payroll Tax?', children: 'Payroll tax is a state tax on wages paid by employers.' },
      { key: '2', label: 'How do I register?', children: 'You can register online through the Revenue NSW portal.' },
      { key: '3', label: 'When is payment due?', children: 'Payment is due by the 7th of each month.' },
    ],
  },
};

export const Accordion: Story = {
  args: {
    accordion: true,
    items: [
      { key: '1', label: 'Section 1', children: 'Only one section can be open at a time.' },
      { key: '2', label: 'Section 2', children: 'Opening this will close Section 1.' },
      { key: '3', label: 'Section 3', children: 'This is accordion behavior.' },
    ],
  },
};

export const Bordered: Story = {
  args: {
    bordered: true,
    items: [
      { key: '1', label: 'Panel 1', children: 'Bordered panel content' },
      { key: '2', label: 'Panel 2', children: 'Another bordered panel' },
    ],
  },
};

export const DefaultOpen: Story = {
  args: {
    defaultActiveKey: ['1', '2'],
    items: [
      { key: '1', label: 'Open by default', children: 'This panel starts open.' },
      { key: '2', label: 'Also open', children: 'This one too.' },
      { key: '3', label: 'Closed', children: 'This starts closed.' },
    ],
  },
};
