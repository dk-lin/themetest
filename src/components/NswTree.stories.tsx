import type { Meta, StoryObj } from '@storybook/react-vite';
import { DownOutlined, FolderOutlined, FileOutlined } from '@ant-design/icons';
import { NswTree } from './NswTree';
import type { TreeDataNode } from 'antd';

const meta: Meta<typeof NswTree> = {
  title: 'Data Display/Tree',
  component: NswTree,
  tags: ['autodocs'],
  argTypes: {
    checkable: {
      control: 'boolean',
    },
    showLine: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswTree>;

const treeData: TreeDataNode[] = [
  {
    title: 'Payment Files',
    key: '0-0',
    children: [
      {
        title: 'CAF Files',
        key: '0-0-0',
        children: [
          { title: 'CAF_20240115.csv', key: '0-0-0-0' },
          { title: 'CAF_20240116.csv', key: '0-0-0-1' },
        ],
      },
      {
        title: 'Bank Files',
        key: '0-0-1',
        children: [
          { title: 'WESTPAC_20240115.txt', key: '0-0-1-0' },
          { title: 'NAB_20240115.txt', key: '0-0-1-1' },
        ],
      },
    ],
  },
  {
    title: 'Export Files',
    key: '0-1',
    children: [
      { title: 'MARS_EXPORT_001.xml', key: '0-1-0' },
      { title: 'MARS_EXPORT_002.xml', key: '0-1-1' },
    ],
  },
];

export const Default: Story = {
  args: {
    'aria-label': 'File tree',
    treeData,
    defaultExpandAll: true,
  },
};

export const WithCheckboxes: Story = {
  args: {
    'aria-label': 'Selectable file tree',
    treeData,
    checkable: true,
    defaultExpandAll: true,
  },
};

export const WithLines: Story = {
  args: {
    'aria-label': 'File tree with lines',
    treeData,
    showLine: true,
    defaultExpandAll: true,
    switcherIcon: <DownOutlined />,
  },
};

export const Selectable: Story = {
  args: {
    'aria-label': 'Selectable tree',
    treeData,
    defaultExpandAll: true,
    defaultSelectedKeys: ['0-0-0-0'],
  },
};

const directoryData: TreeDataNode[] = [
  {
    title: 'payments-integrator',
    key: '0-0',
    children: [
      {
        title: 'ui',
        key: '0-0-0',
        children: [
          {
            title: 'src',
            key: '0-0-0-0',
            children: [
              { title: 'components', key: '0-0-0-0-0', isLeaf: true },
              { title: 'pages', key: '0-0-0-0-1', isLeaf: true },
              { title: 'theme', key: '0-0-0-0-2', isLeaf: true },
            ],
          },
        ],
      },
      {
        title: 'service',
        key: '0-0-1',
        children: [
          { title: 'src', key: '0-0-1-0', isLeaf: true },
          { title: 'pom.xml', key: '0-0-1-1', isLeaf: true },
        ],
      },
    ],
  },
];

export const DirectoryTree: Story = {
  render: () => (
    <NswTree.DirectoryTree
      aria-label="Project directory"
      multiple
      defaultExpandAll
      treeData={directoryData}
    />
  ),
};
