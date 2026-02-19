import type { Meta, StoryObj } from '@storybook/react';
import { NswTooltip } from './NswTooltip';
import { NswButton } from './NswButton';
import { InfoCircleOutlined } from '@ant-design/icons';

const meta: Meta<typeof NswTooltip> = {
  title: 'NSW Components/Tooltip',
  component: NswTooltip,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NswTooltip>;

export const Default: Story = {
  render: () => (
    <NswTooltip title="This is helpful information">
      <NswButton>Hover me</NswButton>
    </NswTooltip>
  ),
};

export const Placements: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <NswTooltip title="Top" placement="top"><NswButton>Top</NswButton></NswTooltip>
      <NswTooltip title="Bottom" placement="bottom"><NswButton>Bottom</NswButton></NswTooltip>
      <NswTooltip title="Left" placement="left"><NswButton>Left</NswButton></NswTooltip>
      <NswTooltip title="Right" placement="right"><NswButton>Right</NswButton></NswTooltip>
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <span>
      PRN Number <NswTooltip title="Payment Reference Number - unique identifier for each transaction">
        <InfoCircleOutlined style={{ color: '#495054', cursor: 'help' }} />
      </NswTooltip>
    </span>
  ),
};

export const ColorVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <NswTooltip title="Default tooltip"><NswButton>Default</NswButton></NswTooltip>
      <NswTooltip title="Blue tooltip" color="blue"><NswButton>Blue</NswButton></NswTooltip>
      <NswTooltip title="Green tooltip" color="green"><NswButton>Green</NswButton></NswTooltip>
    </div>
  ),
};
