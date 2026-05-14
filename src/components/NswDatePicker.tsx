import React from 'react';
import { DatePicker as AntDatePicker } from 'antd';
import type { DatePickerProps as AntDatePickerProps } from 'antd';
import type { RangePickerProps as AntRangePickerProps } from 'antd/es/date-picker';

export interface NswDatePickerProps extends AntDatePickerProps {}

/**
 * NSW DDS DatePicker wrapper.
 * Re-exports Ant DatePicker with NSW theming applied via ConfigProvider.
 */
export const NswDatePicker: React.FC<NswDatePickerProps> = (props) => {
  return <AntDatePicker {...props} />;
};

export interface NswRangePickerProps extends AntRangePickerProps {}

export const NswRangePicker: React.FC<NswRangePickerProps> = (props) => {
  return <AntDatePicker.RangePicker {...props} />;
};

export default NswDatePicker;
