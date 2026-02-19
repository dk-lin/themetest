import type { Meta, StoryObj } from '@storybook/react-vite';
import { NswDivider } from './NswDivider';
import { NswParagraph } from './NswTypography';

const meta: Meta<typeof NswDivider> = {
  title: 'Layout/Divider',
  component: NswDivider,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
    },
    orientation: {
      control: 'select',
      options: ['left', 'center', 'right'],
    },
    dashed: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswDivider>;

export const Default: Story = {
  render: () => (
    <>
      <NswParagraph>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </NswParagraph>
      <NswDivider />
      <NswParagraph>
        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </NswParagraph>
    </>
  ),
};

export const WithText: Story = {
  render: () => (
    <>
      <NswParagraph>Content above</NswParagraph>
      <NswDivider aria-label="Section divider">Section Title</NswDivider>
      <NswParagraph>Content below</NswParagraph>
    </>
  ),
};

export const TextOrientation: Story = {
  render: () => (
    <>
      <NswDivider orientation="left">Left</NswDivider>
      <NswParagraph>Content</NswParagraph>
      <NswDivider orientation="center">Center</NswDivider>
      <NswParagraph>Content</NswParagraph>
      <NswDivider orientation="right">Right</NswDivider>
      <NswParagraph>Content</NswParagraph>
    </>
  ),
};

export const Dashed: Story = {
  render: () => (
    <>
      <NswParagraph>Content above</NswParagraph>
      <NswDivider dashed />
      <NswParagraph>Content below</NswParagraph>
    </>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <span>Text</span>
      <NswDivider type="vertical" />
      <span>Link</span>
      <NswDivider type="vertical" />
      <span>Link</span>
    </div>
  ),
};

export const Plain: Story = {
  render: () => (
    <>
      <NswDivider plain>Plain Text</NswDivider>
      <NswParagraph>
        Plain dividers have no styling on the text.
      </NswParagraph>
    </>
  ),
};
