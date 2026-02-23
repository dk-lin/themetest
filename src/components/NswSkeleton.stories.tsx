import type { Meta, StoryObj } from '@storybook/react-vite';
import { NswSkeleton } from './NswSkeleton';
import { NswList } from './NswList';
import { NswAvatar } from './NswAvatar';

const meta: Meta<typeof NswSkeleton> = {
  title: 'Feedback/Skeleton',
  component: NswSkeleton,
  tags: ['autodocs'],
  argTypes: {
    active: {
      control: 'boolean',
    },
    avatar: {
      control: 'boolean',
    },
    paragraph: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswSkeleton>;

export const Default: Story = {
  args: {
    'aria-label': 'Loading content',
  },
};

export const Active: Story = {
  args: {
    'aria-label': 'Loading with animation',
    active: true,
  },
};

export const WithAvatar: Story = {
  args: {
    'aria-label': 'Loading user profile',
    avatar: true,
    active: true,
  },
};

export const TitleOnly: Story = {
  args: {
    'aria-label': 'Loading title',
    paragraph: false,
    active: true,
  },
};

export const CustomParagraph: Story = {
  args: {
    'aria-label': 'Loading article',
    active: true,
    paragraph: { rows: 4, width: ['100%', '80%', '90%', '60%'] },
  },
};

export const SkeletonElements: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h4>Button</h4>
        <div style={{ display: 'flex', gap: 8 }}>
          <NswSkeleton.Button active />
          <NswSkeleton.Button active size="small" />
          <NswSkeleton.Button active size="large" />
        </div>
      </div>
      
      <div>
        <h4>Avatar</h4>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <NswSkeleton.Avatar active />
          <NswSkeleton.Avatar active size="small" />
          <NswSkeleton.Avatar active size="large" />
          <NswSkeleton.Avatar active shape="square" />
        </div>
      </div>
      
      <div>
        <h4>Input</h4>
        <NswSkeleton.Input active style={{ width: 200 }} />
      </div>
      
      <div>
        <h4>Image</h4>
        <NswSkeleton.Image active />
      </div>
    </div>
  ),
};

export const ListSkeleton: Story = {
  render: () => (
    <NswList
      aria-label="Loading list"
      itemLayout="horizontal"
      dataSource={[{}, {}, {}]}
      renderItem={() => (
        <NswList.Item>
          <NswSkeleton avatar active paragraph={{ rows: 1 }} />
        </NswList.Item>
      )}
    />
  ),
};

export const CardSkeleton: Story = {
  render: () => (
    <div style={{ 
      width: 300, 
      padding: 16, 
      border: '1px solid #CDD3D6', 
      borderRadius: 4 
    }}>
      <NswSkeleton.Image active style={{ width: '100%', height: 150 }} />
      <NswSkeleton active paragraph={{ rows: 2 }} style={{ marginTop: 16 }} />
    </div>
  ),
};
