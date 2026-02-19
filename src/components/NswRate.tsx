import React from 'react';
import { Rate } from 'antd';
import type { RateProps } from 'antd';

export interface NswRateProps extends RateProps {
  /** Accessible label for the rating */
  label: string;
  /** Help text displayed below the rating */
  helpText?: string;
}

/**
 * NSW DDS styled Rate component
 * Star rating input for feedback
 */
export const NswRate: React.FC<NswRateProps> = ({
  label,
  helpText,
  id,
  ...props
}) => {
  const inputId = id || `rate-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const helpId = helpText ? `${inputId}-help` : undefined;
  
  return (
    <div>
      <label 
        htmlFor={inputId}
        id={`${inputId}-label`}
        style={{ 
          display: 'block', 
          marginBottom: 4,
          fontWeight: 600,
        }}
      >
        {label}
      </label>
      <Rate
        aria-labelledby={`${inputId}-label`}
        aria-describedby={helpId}
        {...props}
      />
      {helpText && (
        <div id={helpId} style={{ fontSize: 12, color: '#495054', marginTop: 4 }}>
          {helpText}
        </div>
      )}
    </div>
  );
};
