import React from 'react';
import { InputNumber as AntInputNumber, InputNumberProps as AntInputNumberProps } from 'antd';
import { nswTokens } from '../theme';

export interface NswInputNumberProps extends AntInputNumberProps {
  label: string;
  helperText?: string;
  error?: string;
  required?: boolean;
}

export const NswInputNumber: React.FC<NswInputNumberProps> = ({
  label,
  helperText,
  error,
  required,
  id,
  ...props
}) => {
  const inputId = id || `number-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div style={{ marginBottom: nswTokens.spacing.md }}>
      <label htmlFor={inputId} style={{ display: 'block', marginBottom: nswTokens.spacing.sm, fontWeight: nswTokens.typography.weight.medium }}>
        {label}{required && <span style={{ color: nswTokens.status.error, marginLeft: 4 }} aria-hidden="true">*</span>}
      </label>
      <AntInputNumber
        id={inputId}
        status={error ? 'error' : undefined}
        aria-describedby={[helperId, errorId].filter(Boolean).join(' ') || undefined}
        aria-invalid={!!error || undefined}
        aria-required={required || undefined}
        style={{ width: '100%', ...props.style }}
        {...props}
      />
      {helperText && !error && (
        <div id={helperId} style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.grey['02'] }}>{helperText}</div>
      )}
      {error && (
        <div id={errorId} role="alert" style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.status.error }}>{error}</div>
      )}
    </div>
  );
};

export default NswInputNumber;
