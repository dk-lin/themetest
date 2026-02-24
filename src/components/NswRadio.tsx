import React from 'react';
import { Radio as AntRadio, RadioProps as AntRadioProps } from 'antd';
import type { RadioGroupProps as AntRadioGroupProps } from 'antd/es/radio';
import { nswTokens } from '../theme';

export interface NswRadioProps extends AntRadioProps {}

export interface NswRadioGroupProps extends AntRadioGroupProps {
  label: string;
  helperText?: string;
  error?: string;
  required?: boolean;
}

export const NswRadio: React.FC<NswRadioProps> = (props) => <AntRadio {...props} />;

export const NswRadioGroup: React.FC<NswRadioGroupProps> = ({
  label,
  helperText,
  error,
  required,
  ...props
}) => {
  const groupId = label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const labelId = `${groupId}-label`;
  const helperId = helperText ? `${groupId}-helper` : undefined;
  const errorId = error ? `${groupId}-error` : undefined;

  return (
    <div
      style={{ marginBottom: nswTokens.spacing.md }}
      role="radiogroup"
      aria-labelledby={labelId}
      aria-describedby={[helperId, errorId].filter(Boolean).join(' ') || undefined}
      aria-invalid={!!error || undefined}
      aria-required={required || undefined}
    >
      <div id={labelId} style={{ marginBottom: nswTokens.spacing.sm, fontWeight: nswTokens.typography.weight.medium }}>
        {label}{required && <span style={{ color: nswTokens.status.error, marginLeft: 4 }} aria-hidden="true">*</span>}
      </div>
      <AntRadio.Group {...props} />
      {helperText && !error && <div id={helperId} style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.grey['02'] }}>{helperText}</div>}
      {error && <div id={errorId} role="alert" style={{ marginTop: nswTokens.spacing.xs, fontSize: nswTokens.typography.size.md, color: nswTokens.status.error }}>{error}</div>}
    </div>
  );
};

export default NswRadio;
