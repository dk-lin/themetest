import React from 'react';
import { DatePicker as AntDatePicker } from 'antd';
import type { DatePickerProps as AntDatePickerProps } from 'antd';

const { RangePicker } = AntDatePicker;

export interface NswDatePickerProps extends AntDatePickerProps {
  /** Accessible label for the date picker (required) */
  label: string;
  /** Helper text displayed below the picker */
  helperText?: string;
  /** Error message (displays error state when provided) */
  error?: string;
  /** Hide the label visually (still accessible to screen readers) */
  hideLabel?: boolean;
}

/**
 * NSW DDS styled DatePicker with built-in accessibility.
 */
export const NswDatePicker: React.FC<NswDatePickerProps> = ({
  label,
  helperText,
  error,
  hideLabel = false,
  id,
  ...props
}) => {
  const pickerId = id || `datepicker-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const helperId = `${pickerId}-helper`;
  const errorId = `${pickerId}-error`;

  return (
    <div style={{ marginBottom: 16 }}>
      <label
        htmlFor={pickerId}
        style={{
          display: hideLabel ? 'none' : 'block',
          marginBottom: 8,
          fontWeight: 500,
          color: '#22272B',
        }}
      >
        {label}
      </label>
      <AntDatePicker
        id={pickerId}
        status={error ? 'error' : undefined}
        aria-describedby={error ? errorId : helperText ? helperId : undefined}
        aria-invalid={!!error}
        style={{ width: '100%', ...props.style }}
        {...props}
      />
      {helperText && !error && (
        <div id={helperId} style={{ marginTop: 4, fontSize: 14, color: '#495054' }}>
          {helperText}
        </div>
      )}
      {error && (
        <div id={errorId} role="alert" style={{ marginTop: 4, fontSize: 14, color: '#B81237' }}>
          {error}
        </div>
      )}
    </div>
  );
};

// Range Picker variant
export interface NswRangePickerProps {
  label: string;
  helperText?: string;
  error?: string;
  hideLabel?: boolean;
  id?: string;
  [key: string]: any;
}

export const NswRangePicker: React.FC<NswRangePickerProps> = ({
  label,
  helperText,
  error,
  hideLabel = false,
  id,
  ...props
}) => {
  const pickerId = id || `rangepicker-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const helperId = `${pickerId}-helper`;
  const errorId = `${pickerId}-error`;

  return (
    <div style={{ marginBottom: 16 }}>
      <label
        htmlFor={pickerId}
        style={{
          display: hideLabel ? 'none' : 'block',
          marginBottom: 8,
          fontWeight: 500,
          color: '#22272B',
        }}
      >
        {label}
      </label>
      <RangePicker
        id={pickerId}
        status={error ? 'error' : undefined}
        aria-describedby={error ? errorId : helperText ? helperId : undefined}
        style={{ width: '100%', ...props.style }}
        {...props}
      />
      {helperText && !error && (
        <div id={helperId} style={{ marginTop: 4, fontSize: 14, color: '#495054' }}>
          {helperText}
        </div>
      )}
      {error && (
        <div id={errorId} role="alert" style={{ marginTop: 4, fontSize: 14, color: '#B81237' }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default NswDatePicker;
