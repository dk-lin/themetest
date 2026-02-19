import React from 'react';
import { Select as AntSelect, SelectProps as AntSelectProps } from 'antd';

export interface NswSelectProps extends Omit<AntSelectProps, 'mode'> {
  label: string;
  helperText?: string;
  error?: string;
  multiple?: boolean;
  searchable?: boolean;
}

export const NswSelect: React.FC<NswSelectProps> = ({
  label,
  helperText,
  error,
  multiple = false,
  searchable = false,
  id,
  ...props
}) => {
  const selectId = id || `select-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div style={{ marginBottom: 16 }}>
      <label htmlFor={selectId} style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
        {label}
      </label>
      <AntSelect
        id={selectId}
        mode={multiple ? 'multiple' : undefined}
        showSearch={searchable}
        status={error ? 'error' : undefined}
        style={{ width: '100%', ...props.style }}
        {...props}
      />
      {helperText && !error && (
        <div style={{ marginTop: 4, fontSize: 14, color: '#495054' }}>{helperText}</div>
      )}
      {error && (
        <div role="alert" style={{ marginTop: 4, fontSize: 14, color: '#B81237' }}>{error}</div>
      )}
    </div>
  );
};

export default NswSelect;
