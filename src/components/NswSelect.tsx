import React from 'react';
import { Select as AntSelect, SelectProps as AntSelectProps } from 'antd';
import { nswTokens } from '../theme';

export interface NswSelectProps extends Omit<AntSelectProps, 'mode'> {
  label: string;
  helperText?: string;
  error?: string;
  multiple?: boolean;
  searchable?: boolean;
}

export const NswSelect: React.FC<NswSelectProps> = ({
  label,
  helperText,
  error,
  multiple = false,
  searchable = false,
  id,
  ...props
}) => {
  const selectId = id || `select-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const helperId = helperText ? `${selectId}-helper` : undefined;
  const errorId = error ? `${selectId}-error` : undefined;

  return (
    <div style={{ marginBottom: nswTokens.spacing.md }}>
      <label htmlFor={selectId} style={{ display: 'block', marginBottom: nswTokens.spacing.sm, fontWeight: nswTokens.typography.weight.medium }}>
        {label}
      </label>
      <AntSelect
        id={selectId}
        mode={multiple ? 'multiple' : undefined}
        showSearch={searchable}
        status={error ? 'error' : undefined}
        aria-describedby={[helperId, errorId].filter(Boolean).join(' ') || undefined}
        aria-invalid={!!error || undefined}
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

export default NswSelect;
