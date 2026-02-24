import React from 'react';
import { Input as AntInput, InputProps as AntInputProps } from 'antd';
import { nswTokens } from '../theme';

export interface NswInputProps extends AntInputProps {
  label: string;
  helperText?: string;
  error?: string;
  required?: boolean;
}

export const NswInput: React.FC<NswInputProps> = ({
  label,
  helperText,
  error,
  required,
  id,
  ...props
}) => {
  const inputId = id || `input-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div style={{ marginBottom: nswTokens.spacing.md }}>
      <label htmlFor={inputId} style={{ display: 'block', marginBottom: nswTokens.spacing.sm, fontWeight: nswTokens.typography.weight.medium }}>
        {label}{required && <span style={{ color: nswTokens.status.error, marginLeft: 4 }} aria-hidden="true">*</span>}
      </label>
      <AntInput
        id={inputId}
        status={error ? 'error' : undefined}
        aria-describedby={[helperId, errorId].filter(Boolean).join(' ') || undefined}
        aria-invalid={!!error || undefined}
        aria-required={required || undefined}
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

export default NswInput;
