import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CheckCircleOutlined, SyncOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { NswTag } from './NswTag';

const meta: Meta<typeof NswTag> = {
  title: 'Data Display/Tag',
  component: NswTag,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'info', 'success', 'warning', 'error'],
    },
    closable: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswTag>;

export const Default: Story = {
  args: {
    children: 'Tag',
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <NswTag variant="default">Default</NswTag>
      <NswTag variant="info">Info</NswTag>
      <NswTag variant="success">Success</NswTag>
      <NswTag variant="warning">Warning</NswTag>
      <NswTag variant="error">Error</NswTag>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <NswTag variant="success" icon={<CheckCircleOutlined />}>Completed</NswTag>
      <NswTag variant="info" icon={<SyncOutlined spin />}>Processing</NswTag>
      <NswTag variant="error" icon={<CloseCircleOutlined />}>Failed</NswTag>
    </div>
  ),
};

export const Closable: Story = {
  render: () => {
    const [tags, setTags] = useState(['Tag 1', 'Tag 2', 'Tag 3']);
    return (
      <div style={{ display: 'flex', gap: 8 }}>
        {tags.map(tag => (
          <NswTag 
            key={tag} 
            closable 
            onClose={() => setTags(tags.filter(t => t !== tag))}
          >
            {tag}
          </NswTag>
        ))}
      </div>
    );
  },
};

export const CheckableTags: Story = {
  render: () => {
    const [selectedTags, setSelectedTags] = useState<string[]>(['Category 1']);
    const tagsData = ['Category 1', 'Category 2', 'Category 3', 'Category 4'];
    
    return (
      <div style={{ display: 'flex', gap: 8 }}>
        {tagsData.map(tag => (
          <NswTag.CheckableTag
            key={tag}
            checked={selectedTags.includes(tag)}
            onChange={checked => {
              setSelectedTags(
                checked 
                  ? [...selectedTags, tag] 
                  : selectedTags.filter(t => t !== tag)
              );
            }}
          >
            {tag}
          </NswTag.CheckableTag>
        ))}
      </div>
    );
  },
};
