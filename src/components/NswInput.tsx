import React from 'react';
import { Input as AntInput, InputProps as AntInputProps } from 'antd';
import { nswTokens } from '../theme';

export interface NswInputProps extends AntInputProps {
  label: string;
  helperText?: string;
  error?: string;
}

export const NswInput: React.FC<NswInputProps> = ({
  label,
  helperText,
  error,
  id,
  ...props
}) => {
  const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div style={{ marginBottom: nswTokens.spacing.md }}>
      <label htmlFor={inputId} style={{ display: 'block', marginBottom: nswTokens.spacing.sm, fontWeight: nswTokens.typography.weight.medium }}>
        {label}
      </label>
      <AntInput id={inputId} status={error ? 'error' : undefined} {...props} />
      {helperText && !error && (
        <div style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.grey['02'] }}>{helperText}</div>
      )}
      {error && (
        <div role="alert" style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.status.error }}>{error}</div>
      )}
    </div>
  );
};

export default NswInput;
