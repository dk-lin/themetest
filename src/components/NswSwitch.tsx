import React from 'react';
import { Switch as AntSwitch, SwitchProps as AntSwitchProps } from 'antd';
import { nswTokens } from '../theme';

export interface NswSwitchProps extends AntSwitchProps {
  label: string;
  helperText?: string;
  error?: string;
  required?: boolean;
}

export const NswSwitch: React.FC<NswSwitchProps> = ({ label, helperText, error, required, id, ...props }) => {
  const switchId = id || `switch-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const helperId = helperText ? `${switchId}-helper` : undefined;
  const errorId = error ? `${switchId}-error` : undefined;

  return (
    <div style={{ marginBottom: nswTokens.spacing.md, display: 'flex', alignItems: 'center', gap: nswTokens.spacing.sm + 4 }}>
      <AntSwitch
        id={switchId}
        aria-describedby={[helperId, errorId].filter(Boolean).join(' ') || undefined}
        aria-invalid={!!error || undefined}
        aria-required={required || undefined}
        {...props}
      />
      <div>
        <label htmlFor={switchId} style={{ fontWeight: nswTokens.typography.weight.medium, cursor: 'pointer' }}>
          {label}{required && <span style={{ color: nswTokens.status.error, marginLeft: 4 }} aria-hidden="true">*</span>}
        </label>
        {helperText && !error && <div id={helperId} style={{ fontSize: nswTokens.typography.size.md, color: nswTokens.grey['02'] }}>{helperText}</div>}
        {error && <div id={errorId} role="alert" style={{ fontSize: nswTokens.typography.size.md, color: nswTokens.status.error }}>{error}</div>}
      </div>
    </div>
  );
};

export default NswSwitch;
