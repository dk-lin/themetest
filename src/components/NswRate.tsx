import React from 'react';
import { Rate } from 'antd';
import type { RateProps } from 'antd';
import { nswTokens } from '../theme';

export interface NswRateProps extends RateProps {
  label: string;
  helpText?: string;
  required?: boolean;
}

export const NswRate: React.FC<NswRateProps> = ({
  label,
  helpText,
  required,
  id,
  ...props
}) => {
  const inputId = id || `rate-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const labelId = `${inputId}-label`;
  const helpId = helpText ? `${inputId}-help` : undefined;

  return (
    <div>
      <label
        htmlFor={inputId}
        id={labelId}
        style={{ display: 'block', marginBottom: nswTokens.spacing.xs, fontWeight: nswTokens.typography.weight.medium }}
      >
        {label}{required && <span style={{ color: nswTokens.status.error, marginLeft: 4 }} aria-hidden="true">*</span>}
      </label>
      <Rate
        aria-labelledby={labelId}
        aria-describedby={helpId}
        aria-required={required || undefined}
        {...props}
      />
      {helpText && (
        <div id={helpId} style={{ fontSize: nswTokens.typography.size.md, color: nswTokens.grey['02'], marginTop: nswTokens.spacing.xs }}>
          {helpText}
        </div>
      )}
    </div>
  );
};
