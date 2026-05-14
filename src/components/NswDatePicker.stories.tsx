import type { Meta, StoryObj } from '@storybook/react';
import { NswDatePicker, NswRangePicker } from './NswDatePicker';

const meta: Meta<typeof NswDatePicker> = {
  title: 'NSW Components/DatePicker',
  component: NswDatePicker,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
NSW DDS styled DatePicker with built-in accessibility.

**Accessibility Features:**
- Keyboard navigation support (built into Ant Design)
- Standard Ant DatePicker props supported
        `,
      },
    },
  },
  argTypes: {
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof NswDatePicker>;

export const Default: Story = {
  args: {
    placeholder: 'Select date',
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Select date',
    disabled: true,
  },
};

export const RangePicker: StoryObj<typeof NswRangePicker> = {
  render: () => (
    <NswRangePicker
      placeholder={['Start date', 'End date']}
    />
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 400 }}>
      <NswDatePicker
        placeholder="Select date"
      />
      <NswDatePicker
        placeholder="Disabled date"
        disabled
      />
      <NswRangePicker
        placeholder={['From', 'To']}
      />
    </div>
  ),
};
