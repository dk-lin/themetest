import type { Meta, StoryObj } from '@storybook/react';
import { NswUpload, NswDragger } from './NswUpload';

const meta: Meta<typeof NswUpload> = {
  title: 'NSW Components/Upload',
  component: NswUpload,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswUpload>;

export const Default: Story = {
  args: { label: 'Attachment', helperText: 'Supported formats: PDF, DOC, DOCX' },
};

export const WithError: Story = {
  args: { label: 'Document', error: 'Please upload a valid file' },
};

export const Dragger: StoryObj<typeof NswDragger> = {
  render: () => (
    <NswDragger
      label="Upload CAF File"
      description="Support for single or bulk upload. Max file size: 10MB"
      helperText="Accepted formats: .caf, .csv"
    />
  ),
};

export const DraggerWithError: StoryObj<typeof NswDragger> = {
  render: () => (
    <NswDragger
      label="Upload File"
      description="Drag and drop your file here"
      error="File size exceeds maximum limit"
    />
  ),
};

export const MultipleFiles: Story = {
  args: { label: 'Documents', multiple: true, helperText: 'You can upload multiple files' },
};
