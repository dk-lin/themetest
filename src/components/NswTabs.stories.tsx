import type { Meta, StoryObj } from '@storybook/react';
import { NswTabs } from './NswTabs';
import { FileOutlined, SettingOutlined, UserOutlined } from '@ant-design/icons';

const meta: Meta<typeof NswTabs> = {
  title: 'NSW Components/Tabs',
  component: NswTabs,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
NSW DDS styled Tabs for organizing content.

**Accessibility Features:**
- Arrow key navigation between tabs
- \`role="tablist"\`, \`role="tab"\`, \`role="tabpanel"\` (built into Ant Design)
- \`aria-selected\` indicates active tab
        `,
      },
    },
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['line', 'card', 'editable-card'],
    },
    size: {
      control: 'select',
      options: ['small', 'middle', 'large'],
    },
    centered: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof NswTabs>;

export const Default: Story = {
  args: {
    items: [
      { key: '1', label: 'Overview', children: 'Overview content goes here' },
      { key: '2', label: 'Transactions', children: 'Transactions content goes here' },
      { key: '3', label: 'Reports', children: 'Reports content goes here' },
    ],
  },
};

export const WithIcons: Story = {
  args: {
    items: [
      { key: '1', label: 'Files', icon: <FileOutlined />, children: 'File management content' },
      { key: '2', label: 'Users', icon: <UserOutlined />, children: 'User management content' },
      { key: '3', label: 'Settings', icon: <SettingOutlined />, children: 'Settings content' },
    ],
  },
};

export const CardStyle: Story = {
  args: {
    type: 'card',
    items: [
      { key: '1', label: 'Tab 1', children: 'Content of Tab 1' },
      { key: '2', label: 'Tab 2', children: 'Content of Tab 2' },
      { key: '3', label: 'Tab 3', children: 'Content of Tab 3' },
    ],
  },
};

export const Centered: Story = {
  args: {
    centered: true,
    items: [
      { key: '1', label: 'First', children: 'First tab content' },
      { key: '2', label: 'Second', children: 'Second tab content' },
      { key: '3', label: 'Third', children: 'Third tab content' },
    ],
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <h4>Small</h4>
        <NswTabs
          size="small"
          items={[
            { key: '1', label: 'Tab 1', children: 'Small tabs' },
            { key: '2', label: 'Tab 2', children: 'Content' },
          ]}
        />
      </div>
      <div>
        <h4>Middle (Default)</h4>
        <NswTabs
          size="middle"
          items={[
            { key: '1', label: 'Tab 1', children: 'Middle tabs' },
            { key: '2', label: 'Tab 2', children: 'Content' },
          ]}
        />
      </div>
      <div>
        <h4>Large</h4>
        <NswTabs
          size="large"
          items={[
            { key: '1', label: 'Tab 1', children: 'Large tabs' },
            { key: '2', label: 'Tab 2', children: 'Content' },
          ]}
        />
      </div>
    </div>
  ),
};

export const PaymentWorkflow: Story = {
  args: {
    items: [
      {
        key: 'pending',
        label: 'Pending (12)',
        children: 'List of pending payments awaiting allocation',
      },
      {
        key: 'allocated',
        label: 'Allocated (45)',
        children: 'List of payments successfully allocated to accounts',
      },
      {
        key: 'suspense',
        label: 'Suspense (3)',
        children: 'Payments requiring manual review',
      },
      {
        key: 'exported',
        label: 'Exported (128)',
        children: 'Payments exported to MARS',
      },
    ],
  },
};
