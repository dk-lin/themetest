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
- Required \`label\` prop ensures accessible labeling
- Keyboard navigation support (built into Ant Design)
- Error states with \`aria-invalid\`
        `,
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    helperText: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof NswDatePicker>;

export const Default: Story = {
  args: {
    label: 'Transaction Date',
    placeholder: 'Select date',
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Payment Due Date',
    placeholder: 'Select date',
    helperText: 'Select the date by which payment must be received',
  },
};

export const WithError: Story = {
  args: {
    label: 'Start Date',
    placeholder: 'Select date',
    error: 'Start date is required',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Locked Date',
    placeholder: 'Select date',
    disabled: true,
  },
};

export const RangePicker: StoryObj<typeof NswRangePicker> = {
  render: () => (
    <NswRangePicker
      label="Date Range"
      placeholder={['Start date', 'End date']}
      helperText="Select the reporting period"
    />
  ),
};

export const RangePickerWithError: StoryObj<typeof NswRangePicker> = {
  render: () => (
    <NswRangePicker
      label="Date Range"
      placeholder={['Start date', 'End date']}
      error="Please select a valid date range"
    />
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 400 }}>
      <NswDatePicker
        label="Single Date"
        placeholder="Select date"
      />
      <NswDatePicker
        label="With Helper"
        placeholder="Select date"
        helperText="Choose a date within the current financial year"
      />
      <NswDatePicker
        label="With Error"
        placeholder="Select date"
        error="Date is required"
      />
      <NswRangePicker
        label="Date Range"
        placeholder={['From', 'To']}
      />
    </div>
  ),
};
