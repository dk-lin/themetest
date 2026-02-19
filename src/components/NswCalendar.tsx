import React from 'react';
import { Calendar } from 'antd';
import type { CalendarProps } from 'antd';
import type { Dayjs } from 'dayjs';

export interface NswCalendarProps extends CalendarProps<Dayjs> {
  /** Accessible label for the calendar */
  'aria-label': string;
}

/**
 * NSW DDS styled Calendar component
 * Full calendar display for date selection
 */
export const NswCalendar: React.FC<NswCalendarProps> = ({
  'aria-label': ariaLabel,
  ...props
}) => {
  return (
    <div role="application" aria-label={ariaLabel}>
      <Calendar {...props} />
    </div>
  );
};
