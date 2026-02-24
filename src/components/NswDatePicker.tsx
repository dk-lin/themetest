import React from 'react';
import { DatePicker as AntDatePicker } from 'antd';
import type { DatePickerProps as AntDatePickerProps } from 'antd';
import type { RangePickerProps as AntRangePickerProps } from 'antd/es/date-picker';
import { nswTokens } from '../theme';

const { RangePicker } = AntDatePicker;

export interface NswDatePickerProps extends AntDatePickerProps {
  label: string;
  helperText?: string;
  error?: string;
  hideLabel?: boolean;
  required?: boolean;
}

export const NswDatePicker: React.FC<NswDatePickerProps> = ({
  label,
  helperText,
  error,
  hideLabel = false,
  required,
  id,
  ...props
}) => {
  const pickerId = id || `datepicker-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const helperId = helperText ? `${pickerId}-helper` : undefined;
  const errorId = error ? `${pickerId}-error` : undefined;

  return (
    <div style={{ marginBottom: nswTokens.spacing.md }}>
      <label
        htmlFor={pickerId}
        style={{
          display: hideLabel ? 'none' : 'block',
          marginBottom: nswTokens.spacing.sm,
          fontWeight: nswTokens.typography.weight.medium,
          color: nswTokens.grey['01'],
        }}
      >
        {label}{required && <span style={{ color: nswTokens.status.error, marginLeft: 4 }} aria-hidden="true">*</span>}
      </label>
      <AntDatePicker
        id={pickerId}
        status={error ? 'error' : undefined}
        aria-describedby={[helperId, errorId].filter(Boolean).join(' ') || undefined}
        aria-invalid={!!error || undefined}
        aria-required={required || undefined}
        style={{ width: '100%', ...props.style }}
        {...props}
      />
      {helperText && !error && (
        <div id={helperId} style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.grey['02'] }}>
          {helperText}
        </div>
      )}
      {error && (
        <div id={errorId} role="alert" style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.status.error }}>
          {error}
        </div>
      )}
    </div>
  );
};

export interface NswRangePickerProps extends Omit<AntRangePickerProps, 'id'> {
  label: string;
  helperText?: string;
  error?: string;
  hideLabel?: boolean;
  id?: string;
  required?: boolean;
}

export const NswRangePicker: React.FC<NswRangePickerProps> = ({
  label,
  helperText,
  error,
  hideLabel = false,
  required,
  id,
  ...props
}) => {
  const pickerId = id || `rangepicker-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const helperId = helperText ? `${pickerId}-helper` : undefined;
  const errorId = error ? `${pickerId}-error` : undefined;

  return (
    <div style={{ marginBottom: nswTokens.spacing.md }}>
      <label
        htmlFor={pickerId}
        style={{
          display: hideLabel ? 'none' : 'block',
          marginBottom: nswTokens.spacing.sm,
          fontWeight: nswTokens.typography.weight.medium,
          color: nswTokens.grey['01'],
        }}
      >
        {label}{required && <span style={{ color: nswTokens.status.error, marginLeft: 4 }} aria-hidden="true">*</span>}
      </label>
      <RangePicker
        id={pickerId}
        status={error ? 'error' : undefined}
        aria-describedby={[helperId, errorId].filter(Boolean).join(' ') || undefined}
        aria-invalid={!!error || undefined}
        aria-required={required || undefined}
        style={{ width: '100%', ...props.style }}
        {...props}
      />
      {helperText && !error && (
        <div id={helperId} style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.grey['02'] }}>
          {helperText}
        </div>
      )}
      {error && (
        <div id={errorId} role="alert" style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.status.error }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default NswDatePicker;
