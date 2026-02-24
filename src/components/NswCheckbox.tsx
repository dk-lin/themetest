import React from 'react';
import { Checkbox as AntCheckbox, CheckboxProps as AntCheckboxProps } from 'antd';
import type { CheckboxGroupProps as AntCheckboxGroupProps } from 'antd/es/checkbox';
import { nswTokens } from '../theme';

export interface NswCheckboxProps extends AntCheckboxProps {
  label?: string;
}

export interface NswCheckboxGroupProps extends AntCheckboxGroupProps {
  label: string;
  helperText?: string;
  error?: string;
}

export const NswCheckbox: React.FC<NswCheckboxProps> = ({ label, children, ...props }) => (
  <AntCheckbox {...props}>{label || children}</AntCheckbox>
);

export const NswCheckboxGroup: React.FC<NswCheckboxGroupProps> = ({
  label,
  helperText,
  error,
  ...props
}) => {
  const groupId = label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const labelId = `${groupId}-label`;
  const helperId = helperText ? `${groupId}-helper` : undefined;
  const errorId = error ? `${groupId}-error` : undefined;

  return (
    <div
      style={{ marginBottom: nswTokens.spacing.md }}
      role="group"
      aria-labelledby={labelId}
      aria-describedby={[helperId, errorId].filter(Boolean).join(' ') || undefined}
      aria-invalid={!!error || undefined}
    >
      <div id={labelId} style={{ marginBottom: nswTokens.spacing.sm, fontWeight: nswTokens.typography.weight.medium }}>{label}</div>
      <AntCheckbox.Group {...props} />
      {helperText && !error && <div id={helperId} style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.grey['02'] }}>{helperText}</div>}
      {error && <div id={errorId} role="alert" style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.status.error }}>{error}</div>}
    </div>
  );
};

export default NswCheckbox;
