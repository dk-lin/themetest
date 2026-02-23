import type { Meta, StoryObj } from '@storybook/react-vite';
import { MessageOutlined, LikeOutlined, StarOutlined } from '@ant-design/icons';
import { NswList } from './NswList';
import { NswAvatar } from './NswAvatar';
import { nswTokens } from '../theme';

const meta: Meta<typeof NswList> = {
  title: 'Data Display/List',
  component: NswList,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['default', 'small', 'large'],
    },
    bordered: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswList>;

const simpleData = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];

export const Default: Story = {
  args: {
    'aria-label': 'Simple list',
    dataSource: simpleData,
    renderItem: (item) => <NswList.Item>{item as string}</NswList.Item>,
  },
};

export const Bordered: Story = {
  args: {
    'aria-label': 'Bordered list',
    bordered: true,
    dataSource: simpleData,
    renderItem: (item) => <NswList.Item>{item as string}</NswList.Item>,
    header: <div>Header</div>,
    footer: <div>Footer</div>,
  },
};

const listData = [
  { title: 'Payment Received', description: 'Payment of $1,234.56 received from John Smith' },
  { title: 'File Processed', description: 'Bank file CAF_20240115.csv processed successfully' },
  { title: 'Export Complete', description: 'MARS export completed with 150 records' },
  { title: 'Allocation Updated', description: 'PRN 123456789 allocated to account A-12345' },
];

export const WithMeta: Story = {
  render: () => (
    <NswList
      aria-label="Activity list"
      itemLayout="horizontal"
      dataSource={listData}
      renderItem={(item) => (
        <NswList.Item>
          <NswList.Item.Meta
            avatar={<NswAvatar alt={item.title} style={{ backgroundColor: nswTokens.brand.dark }}>P</NswAvatar>}
            title={item.title}
            description={item.description}
          />
        </NswList.Item>
      )}
    />
  ),
};

const verticalData = [
  {
    href: '#',
    title: 'Payment Processing Guide',
    avatar: 'https://api.dicebear.com/7.x/miniavs/svg?seed=1',
    description: 'Learn how to process payments efficiently using the new system.',
    content: 'This guide covers the complete workflow from file import to MARS export.',
  },
  {
    href: '#',
    title: 'Reconciliation Best Practices',
    avatar: 'https://api.dicebear.com/7.x/miniavs/svg?seed=2',
    description: 'Best practices for reconciling bank files with internal records.',
    content: 'Follow these steps to ensure accurate reconciliation every time.',
  },
];

export const VerticalLayout: Story = {
  render: () => (
    <NswList
      aria-label="Articles list"
      itemLayout="vertical"
      size="large"
      dataSource={verticalData}
      renderItem={(item) => (
        <NswList.Item
          key={item.title}
          actions={[
            <span key="star"><StarOutlined /> 156</span>,
            <span key="like"><LikeOutlined /> 42</span>,
            <span key="message"><MessageOutlined /> 8</span>,
          ]}
        >
          <NswList.Item.Meta
            avatar={<NswAvatar alt={item.title} src={item.avatar} />}
            title={<a href={item.href}>{item.title}</a>}
            description={item.description}
          />
          {item.content}
        </NswList.Item>
      )}
    />
  ),
};

export const LoadMore: Story = {
  render: () => (
    <NswList
      aria-label="Loadable list"
      loading={false}
      itemLayout="horizontal"
      loadMore={
        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <button style={{ 
            padding: '8px 16px', 
            background: nswTokens.brand.dark, 
            color: 'white',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer'
          }}>
            Load More
          </button>
        </div>
      }
      dataSource={listData.slice(0, 2)}
      renderItem={(item) => (
        <NswList.Item>
          <NswList.Item.Meta
            avatar={<NswAvatar alt={item.title} style={{ backgroundColor: nswTokens.brand.supplementary }}>A</NswAvatar>}
            title={item.title}
            description={item.description}
          />
        </NswList.Item>
      )}
    />
  ),
};
