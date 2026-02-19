import type { Meta, StoryObj } from '@storybook/react-vite';
import { NswSpace } from './NswSpace';
import { NswInput } from './NswInput';
import { NswSelect } from './NswSelect';
import { NswButton } from './NswButton';

/** Reusable placeholder box for demonstrating spacing */
const Box = ({ children, width = 80, height = 32 }: { children?: React.ReactNode; width?: number; height?: number }) => (
  <div
    style={{
      width,
      height,
      backgroundColor: '#E4E4E6',
      borderRadius: 4,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 12,
      color: '#6D7079',
    }}
  >
    {children}
  </div>
);

const meta: Meta<typeof NswSpace> = {
  title: 'Layout/Space',
  component: NswSpace,
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
    },
    size: {
      control: 'select',
      options: ['small', 'middle', 'large'],
    },
    wrap: {
      control: 'boolean',
    },
    align: {
      control: 'select',
      options: ['start', 'end', 'center', 'baseline'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswSpace>;

export const Default: Story = {
  render: () => (
    <NswSpace>
      <Box>Item 1</Box>
      <Box>Item 2</Box>
      <Box>Item 3</Box>
    </NswSpace>
  ),
};

export const Vertical: Story = {
  render: () => (
    <NswSpace direction="vertical" style={{ width: 300 }}>
      <Box width={300}>Item 1</Box>
      <Box width={300}>Item 2</Box>
      <Box width={300}>Item 3</Box>
    </NswSpace>
  ),
};

export const Sizes: Story = {
  render: () => (
    <NswSpace direction="vertical" size="large">
      <NswSpace size="small">
        <Box>Small</Box>
        <Box>Small</Box>
        <Box>Small</Box>
      </NswSpace>
      <NswSpace size="middle">
        <Box>Middle</Box>
        <Box>Middle</Box>
        <Box>Middle</Box>
      </NswSpace>
      <NswSpace size="large">
        <Box>Large</Box>
        <Box>Large</Box>
        <Box>Large</Box>
      </NswSpace>
    </NswSpace>
  ),
};

export const CustomSize: Story = {
  render: () => (
    <NswSpace size={[8, 16]} wrap>
      {Array.from({ length: 10 }, (_, i) => (
        <Box key={i}>Box {i + 1}</Box>
      ))}
    </NswSpace>
  ),
};

export const Wrap: Story = {
  render: () => (
    <NswSpace wrap style={{ width: 300 }}>
      {Array.from({ length: 8 }, (_, i) => (
        <Box key={i}>Box {i + 1}</Box>
      ))}
    </NswSpace>
  ),
};

export const Alignment: Story = {
  render: () => (
    <NswSpace direction="vertical" size="large">
      <NswSpace align="start">
        <Box height={60}>Tall</Box>
        <Box>Start</Box>
      </NswSpace>
      <NswSpace align="center">
        <Box height={60}>Tall</Box>
        <Box>Center</Box>
      </NswSpace>
      <NswSpace align="end">
        <Box height={60}>Tall</Box>
        <Box>End</Box>
      </NswSpace>
    </NswSpace>
  ),
};

export const Compact: Story = {
  render: () => (
    <NswSpace direction="vertical" size="large">
      <NswSpace.Compact>
        <NswInput label="" placeholder="Search..." style={{ width: 200 }} />
        <NswButton variant="primary" aria-label="Search">Search</NswButton>
      </NswSpace.Compact>
      <NswSpace.Compact>
        <NswSelect
          label=""
          options={[
            { value: 'all', label: 'All' },
            { value: 'pending', label: 'Pending' },
          ]}
          defaultValue="all"
          style={{ width: 100 }}
        />
        <NswInput label="" placeholder="Filter..." style={{ width: 150 }} />
        <NswButton aria-label="Apply">Apply</NswButton>
      </NswSpace.Compact>
    </NswSpace>
  ),
};

export const Split: Story = {
  render: () => (
    <NswSpace split={<span style={{ color: '#CDD3D6' }}>|</span>}>
      <span>Item 1</span>
      <span>Item 2</span>
      <span>Item 3</span>
    </NswSpace>
  ),
};
