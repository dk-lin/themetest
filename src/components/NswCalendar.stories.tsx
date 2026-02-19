import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { NswCalendar } from './NswCalendar';
import { NswBadge } from './NswBadge';
import { nswTokens } from '../theme';

const meta: Meta<typeof NswCalendar> = {
  title: 'Data Display/Calendar',
  component: NswCalendar,
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'radio',
      options: ['month', 'year'],
    },
    fullscreen: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswCalendar>;

export const Default: Story = {
  args: {
    'aria-label': 'Calendar',
  },
};

export const CardMode: Story = {
  args: {
    'aria-label': 'Compact calendar',
    fullscreen: false,
  },
};

export const YearMode: Story = {
  args: {
    'aria-label': 'Year calendar',
    mode: 'year',
  },
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState<Dayjs>(dayjs());
    
    return (
      <div>
        <p style={{ marginBottom: 16 }}>
          Selected: {value.format('YYYY-MM-DD')}
        </p>
        <NswCalendar
          aria-label="Controlled calendar"
          value={value}
          onSelect={setValue}
          fullscreen={false}
        />
      </div>
    );
  },
};

export const WithEvents: Story = {
  render: () => {
    const events: Record<string, { type: 'success' | 'warning' | 'error'; content: string }[]> = {
      '2026-02-03': [
        { type: 'success', content: 'Payment processed' },
        { type: 'warning', content: 'Review pending' },
      ],
      '2026-02-10': [
        { type: 'error', content: 'Failed import' },
      ],
      '2026-02-15': [
        { type: 'success', content: 'MARS export' },
        { type: 'success', content: 'Reconciliation' },
      ],
    };

    const dateCellRender = (value: Dayjs) => {
      const dateKey = value.format('YYYY-MM-DD');
      const dayEvents = events[dateKey] || [];
      
      return (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {dayEvents.map((event, index) => (
            <li key={index}>
              <NswBadge status={event.type} text={event.content} />
            </li>
          ))}
        </ul>
      );
    };

    return (
      <NswCalendar
        aria-label="Calendar with events"
        cellRender={(current, info) => {
          if (info.type === 'date') return dateCellRender(current);
          return info.originNode;
        }}
      />
    );
  },
};

export const DisabledDates: Story = {
  render: () => {
    const disabledDate = (current: Dayjs) => {
      // Disable weekends
      return current.day() === 0 || current.day() === 6;
    };

    return (
      <NswCalendar
        aria-label="Calendar with disabled weekends"
        disabledDate={disabledDate}
        fullscreen={false}
      />
    );
  },
};
