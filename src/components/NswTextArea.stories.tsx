import type { Meta, StoryObj } from '@storybook/react';
import { NswTextArea } from './NswTextArea';

const meta: Meta<typeof NswTextArea> = {
  title: 'NSW Components/TextArea',
  component: NswTextArea,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswTextArea>;

export const Default: Story = {
  args: { label: 'Description', placeholder: 'Enter description...', rows: 4 },
};

export const WithHelper: Story = {
  args: { label: 'Notes', placeholder: 'Add notes...', rows: 3, helperText: 'Maximum 500 characters' },
};

export const WithError: Story = {
  args: { label: 'Comments', placeholder: 'Enter comments...', rows: 3, error: 'Comments are required' },
};

export const WithCharCount: Story = {
  args: { label: 'Message', placeholder: 'Type your message...', rows: 4, showCount: true, maxLength: 200 },
};

export const Disabled: Story = {
  args: { label: 'Read-only notes', value: 'This content cannot be edited', rows: 3, disabled: true },
};
