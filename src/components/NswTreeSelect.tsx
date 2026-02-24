import React from 'react';
import { TreeSelect } from 'antd';
import type { TreeSelectProps } from 'antd';
import { nswTokens } from '../theme';

export interface NswTreeSelectProps extends TreeSelectProps {
  label: string;
  helpText?: string;
  error?: string;
  required?: boolean;
}

export const NswTreeSelect: React.FC<NswTreeSelectProps> = ({
  label,
  helpText,
  error,
  required,
  id,
  status,
  ...props
}) => {
  const inputId = id || `tree-select-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const helpId = helpText ? `${inputId}-help` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div>
      <label
        htmlFor={inputId}
        style={{ display: 'block', marginBottom: nswTokens.spacing.xs, fontWeight: nswTokens.typography.weight.medium }}
      >
        {label}{required && <span style={{ color: nswTokens.status.error, marginLeft: 4 }} aria-hidden="true">*</span>}
      </label>
      <TreeSelect
        id={inputId}
        status={error ? 'error' : status}
        aria-describedby={[helpId, errorId].filter(Boolean).join(' ') || undefined}
        aria-invalid={!!error || undefined}
        aria-required={required || undefined}
        style={{ width: '100%' }}
        {...props}
      />
      {helpText && !error && (
        <div id={helpId} style={{ fontSize: nswTokens.typography.size.md, color: nswTokens.grey['02'], marginTop: nswTokens.spacing.xs }}>
          {helpText}
        </div>
      )}
      {error && (
        <div id={errorId} style={{ fontSize: nswTokens.typography.size.md, color: nswTokens.status.error, marginTop: nswTokens.spacing.xs }} role="alert">
          {error}
        </div>
      )}
    </div>
  );
};
