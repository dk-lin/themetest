import React from 'react';
import { InputNumber as AntInputNumber, InputNumberProps as AntInputNumberProps } from 'antd';

export interface NswInputNumberProps extends AntInputNumberProps {
  label: string;
  helperText?: string;
  error?: string;
}

export const NswInputNumber: React.FC<NswInputNumberProps> = ({
  label,
  helperText,
  error,
  id,
  ...props
}) => {
  const inputId = id || `number-${label.toLowerCase().replace(/\s+/g, '-')}`;
  return (
    <div style={{ marginBottom: 16 }}>
      <label htmlFor={inputId} style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
        {label}
      </label>
      <AntInputNumber id={inputId} status={error ? 'error' : undefined} style={{ width: '100%', ...props.style }} {...props} />
      {helperText && !error && <div style={{ marginTop: 4, fontSize: 14, color: '#495054' }}>{helperText}</div>}
      {error && <div role="alert" style={{ marginTop: 4, fontSize: 14, color: '#B81237' }}>{error}</div>}
    </div>
  );
};

export default NswInputNumber;
