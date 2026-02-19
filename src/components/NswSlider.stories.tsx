import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { NswSlider } from './NswSlider';
import { NswInputNumber } from './NswInputNumber';

const meta: Meta<typeof NswSlider> = {
  title: 'Form/Slider',
  component: NswSlider,
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
    },
    vertical: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswSlider>;

export const Default: Story = {
  args: {
    label: 'Value',
    defaultValue: 30,
  },
};

export const WithHelpText: Story = {
  args: {
    label: 'Amount',
    helpText: 'Select a value between 0 and 100',
    defaultValue: 50,
  },
};

export const Range: Story = {
  args: {
    label: 'Price Range',
    range: true,
    defaultValue: [20, 50],
  },
};

export const WithMarks: Story = {
  args: {
    label: 'Temperature',
    marks: {
      0: '0°C',
      26: '26°C',
      37: '37°C',
      100: '100°C',
    },
    defaultValue: 37,
  },
};

export const Steps: Story = {
  args: {
    label: 'Quantity',
    step: 10,
    marks: {
      0: '0',
      20: '20',
      40: '40',
      60: '60',
      80: '80',
      100: '100',
    },
    defaultValue: 40,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Slider',
    disabled: true,
    defaultValue: 30,
  },
};

export const Vertical: Story = {
  render: () => (
    <div style={{ height: 300, marginLeft: 50 }}>
      <NswSlider
        label="Vertical Slider"
        vertical
        defaultValue={30}
      />
    </div>
  ),
};

export const WithInputNumber: Story = {
  render: () => {
    const [value, setValue] = useState(1);
    
    return (
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <NswSlider
            label="Percentage"
            min={1}
            max={100}
            onChange={(val) => setValue(val as number)}
            value={value}
          />
        </div>
        <NswInputNumber
          label=""
          min={1}
          max={100}
          style={{ width: 80 }}
          value={value}
          onChange={(val) => setValue(val as number)}
        />
      </div>
    );
  },
};

export const CustomTooltip: Story = {
  args: {
    label: 'Custom Tooltip',
    tooltip: {
      formatter: (value) => `${value}%`,
    },
    defaultValue: 50,
  },
};

export const RangeWithLabels: Story = {
  args: {
    label: 'Date Range Filter',
    range: true,
    marks: {
      0: 'Jan',
      25: 'Apr',
      50: 'Jul',
      75: 'Oct',
      100: 'Dec',
    },
    defaultValue: [25, 75],
  },
};
