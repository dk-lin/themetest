import React from 'react';
import { Cascader } from 'antd';

export interface NswCascaderProps {
  label: string;
  helpText?: string;
  error?: string;
  id?: string;
  [key: string]: unknown;
}

export const NswCascader: React.FC<NswCascaderProps> = ({
  label,
  helpText,
  error,
  id,
  ...props
}) => {
  const inputId = id || `cascader-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const helpId = helpText ? `${inputId}-help` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div>
      <label
        htmlFor={inputId}
        style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}
      >
        {label}
      </label>
      <Cascader
        id={inputId}
        status={error ? 'error' : undefined}
        aria-describedby={[helpId, errorId].filter(Boolean).join(' ') || undefined}
        style={{ width: '100%' }}
        {...(props as Record<string, unknown>)}
      />
      {helpText && !error && (
        <div id={helpId} style={{ fontSize: 12, color: '#495054', marginTop: 4 }}>
          {helpText}
        </div>
      )}
      {error && (
        <div id={errorId} style={{ fontSize: 12, color: '#B81237', marginTop: 4 }} role="alert">
          {error}
        </div>
      )}
    </div>
  );
};
