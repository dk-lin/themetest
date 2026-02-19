import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { HeartOutlined, HeartFilled, FrownOutlined, MehOutlined, SmileOutlined } from '@ant-design/icons';
import { NswRate } from './NswRate';
import { nswTokens } from '../theme';

const meta: Meta<typeof NswRate> = {
  title: 'Form/Rate',
  component: NswRate,
  tags: ['autodocs'],
  argTypes: {
    count: {
      control: 'number',
    },
    allowHalf: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswRate>;

export const Default: Story = {
  args: {
    label: 'Rating',
  },
};

export const WithDefaultValue: Story = {
  args: {
    label: 'Service Rating',
    defaultValue: 3,
  },
};

export const WithHelpText: Story = {
  args: {
    label: 'How would you rate this service?',
    helpText: 'Your feedback helps us improve',
    defaultValue: 4,
  },
};

export const HalfStars: Story = {
  args: {
    label: 'Detailed Rating',
    allowHalf: true,
    defaultValue: 3.5,
  },
};

export const CustomCount: Story = {
  args: {
    label: 'Priority Level',
    count: 10,
    defaultValue: 7,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Read-only Rating',
    disabled: true,
    defaultValue: 4,
  },
};

export const CustomCharacter: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <NswRate
        label="Heart Rating"
        character={({ index = 0, value = 0 }) => 
          index < value ? <HeartFilled /> : <HeartOutlined />
        }
        defaultValue={3}
        style={{ color: nswTokens.brand.accent }}
      />
      
      <NswRate
        label="Letter Rating"
        character="A"
        defaultValue={3}
        style={{ color: nswTokens.brand.dark }}
      />
    </div>
  ),
};

export const CustomIcons: Story = {
  render: () => {
    const customIcons: Record<number, React.ReactNode> = {
      1: <FrownOutlined />,
      2: <FrownOutlined />,
      3: <MehOutlined />,
      4: <SmileOutlined />,
      5: <SmileOutlined />,
    };
    
    return (
      <NswRate
        label="Satisfaction"
        character={({ index = 0 }) => customIcons[index + 1]}
        defaultValue={3}
      />
    );
  },
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState(3);
    const desc = ['Terrible', 'Bad', 'Normal', 'Good', 'Excellent'];
    
    return (
      <div>
        <NswRate
          label="Experience Rating"
          tooltips={desc}
          onChange={setValue}
          value={value}
        />
        {value ? <span style={{ marginLeft: 8 }}>{desc[value - 1]}</span> : null}
      </div>
    );
  },
};
