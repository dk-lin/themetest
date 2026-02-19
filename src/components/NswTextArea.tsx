import React from 'react';
import { Input } from 'antd';
import type { TextAreaProps as AntTextAreaProps } from 'antd/es/input';

const { TextArea: AntTextArea } = Input;

export interface NswTextAreaProps extends AntTextAreaProps {
  label: string;
  helperText?: string;
  error?: string;
}

export const NswTextArea: React.FC<NswTextAreaProps> = ({
  label,
  helperText,
  error,
  id,
  ...props
}) => {
  const textareaId = id || `textarea-${label.toLowerCase().replace(/\s+/g, '-')}`;
  return (
    <div style={{ marginBottom: 16 }}>
      <label htmlFor={textareaId} style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
        {label}
      </label>
      <AntTextArea id={textareaId} status={error ? 'error' : undefined} {...props} />
      {helperText && !error && <div style={{ marginTop: 4, fontSize: 14, color: '#495054' }}>{helperText}</div>}
      {error && <div role="alert" style={{ marginTop: 4, fontSize: 14, color: '#B81237' }}>{error}</div>}
    </div>
  );
};

export default NswTextArea;
