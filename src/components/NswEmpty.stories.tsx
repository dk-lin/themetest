import type { Meta, StoryObj } from '@storybook/react';
import { NswEmpty } from './NswEmpty';
import { NswButton } from './NswButton';

const meta: Meta<typeof NswEmpty> = {
  title: 'NSW Components/Empty',
  component: NswEmpty,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswEmpty>;

export const Default: Story = {
  args: {},
};

export const WithDescription: Story = {
  args: { description: 'No transactions found' },
};

export const NoDescription: Story = {
  args: { description: false },
};

export const WithAction: Story = {
  render: () => (
    <NswEmpty description="No files uploaded yet">
      <NswButton variant="primary">Upload File</NswButton>
    </NswEmpty>
  ),
};

export const Simple: Story = {
  args: { image: NswEmpty.PRESENTED_IMAGE_SIMPLE, description: 'No data' },
};

export const CustomImage: Story = {
  render: () => (
    <NswEmpty
      image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
      imageStyle={{ height: 60 }}
      description="Custom empty state"
    >
      <NswButton variant="primary">Create New</NswButton>
    </NswEmpty>
  ),
};
