import type { Meta, StoryObj } from '@storybook/react-vite';
import { NswImage } from './NswImage';

const meta: Meta<typeof NswImage> = {
  title: 'Data Display/Image',
  component: NswImage,
  tags: ['autodocs'],
  argTypes: {
    width: {
      control: 'number',
    },
    height: {
      control: 'number',
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswImage>;

export const Default: Story = {
  args: {
    alt: 'Sample image',
    width: 200,
    src: 'https://picsum.photos/200/200',
  },
};

export const WithFallback: Story = {
  args: {
    alt: 'Image with fallback',
    width: 200,
    height: 200,
    src: 'https://invalid-url.com/image.jpg',
    fallback: 'https://picsum.photos/200/200?grayscale',
  },
};

export const WithPlaceholder: Story = {
  args: {
    alt: 'Image with placeholder',
    width: 200,
    src: 'https://picsum.photos/200/200?random=1',
    placeholder: true,
  },
};

export const PreviewDisabled: Story = {
  args: {
    alt: 'Non-previewable image',
    width: 200,
    src: 'https://picsum.photos/200/200?random=2',
    preview: false,
  },
};

export const PreviewGroup: Story = {
  render: () => (
    <NswImage.PreviewGroup aria-label="Payment receipts gallery">
      <div style={{ display: 'flex', gap: 8 }}>
        <NswImage
          alt="Receipt 1"
          width={100}
          src="https://picsum.photos/100/100?random=1"
        />
        <NswImage
          alt="Receipt 2"
          width={100}
          src="https://picsum.photos/100/100?random=2"
        />
        <NswImage
          alt="Receipt 3"
          width={100}
          src="https://picsum.photos/100/100?random=3"
        />
        <NswImage
          alt="Receipt 4"
          width={100}
          src="https://picsum.photos/100/100?random=4"
        />
      </div>
    </NswImage.PreviewGroup>
  ),
};

export const CustomPreview: Story = {
  args: {
    alt: 'Custom preview image',
    width: 200,
    src: 'https://picsum.photos/200/200?random=5',
    preview: {
      src: 'https://picsum.photos/800/800?random=5',
    },
  },
};
