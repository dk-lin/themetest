import type { Meta, StoryObj } from '@storybook/react-vite';
import { UserOutlined, AntDesignOutlined } from '@ant-design/icons';
import { NswAvatar } from './NswAvatar';
import { nswTokens } from '../theme';

const meta: Meta<typeof NswAvatar> = {
  title: 'Data Display/Avatar',
  component: NswAvatar,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'default', 'large', 64, 80],
    },
    shape: {
      control: 'radio',
      options: ['circle', 'square'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswAvatar>;

export const Default: Story = {
  args: {
    alt: 'User avatar',
    icon: <UserOutlined />,
  },
};

export const WithImage: Story = {
  args: {
    alt: 'Profile picture',
    src: 'https://api.dicebear.com/7.x/miniavs/svg?seed=1',
  },
};

export const WithInitials: Story = {
  args: {
    alt: 'John Doe',
    children: 'JD',
    style: { backgroundColor: nswTokens.brand.dark },
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <NswAvatar alt="Small avatar" size="small" icon={<UserOutlined />} />
      <NswAvatar alt="Default avatar" size="default" icon={<UserOutlined />} />
      <NswAvatar alt="Large avatar" size="large" icon={<UserOutlined />} />
      <NswAvatar alt="Custom size avatar" size={64} icon={<UserOutlined />} />
    </div>
  ),
};

export const Shapes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <NswAvatar alt="Circle avatar" shape="circle" icon={<UserOutlined />} />
      <NswAvatar alt="Square avatar" shape="square" icon={<UserOutlined />} />
    </div>
  ),
};

export const AvatarGroup: Story = {
  render: () => (
    <NswAvatar.Group aria-label="Team members" maxCount={3}>
      <NswAvatar alt="User 1" src="https://api.dicebear.com/7.x/miniavs/svg?seed=1" />
      <NswAvatar alt="User 2" style={{ backgroundColor: nswTokens.brand.dark }}>K</NswAvatar>
      <NswAvatar alt="User 3" style={{ backgroundColor: nswTokens.brand.supplementary }} icon={<UserOutlined />} />
      <NswAvatar alt="User 4" style={{ backgroundColor: nswTokens.brand.accent }} icon={<AntDesignOutlined />} />
    </NswAvatar.Group>
  ),
};
