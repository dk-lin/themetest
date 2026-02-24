import React from 'react';
import { Cascader } from 'antd';
import type { CascaderProps as AntCascaderProps, DefaultOptionType } from 'antd/es/cascader';
import { nswTokens } from '../theme';

export interface NswCascaderProps extends Omit<AntCascaderProps, 'label'> {
  label: string;
  helpText?: string;
  error?: string;
  required?: boolean;
}

export const NswCascader: React.FC<NswCascaderProps> = ({
  label,
  helpText,
  error,
  required,
  id,
  ...props
}) => {
  const inputId = id || `cascader-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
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
      <Cascader
        id={inputId}
        status={error ? 'error' : undefined}
        aria-describedby={[helpId, errorId].filter(Boolean).join(' ') || undefined}
        aria-invalid={!!error || undefined}
        aria-required={required || undefined}
        style={{ width: '100%' }}
        {...(props as any)}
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
