import React from 'react';
import { Checkbox as AntCheckbox, CheckboxProps as AntCheckboxProps } from 'antd';
import type { CheckboxGroupProps as AntCheckboxGroupProps } from 'antd/es/checkbox';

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
}) => (
  <div style={{ marginBottom: 16 }} role="group" aria-labelledby={`${label}-label`}>
    <div id={`${label}-label`} style={{ marginBottom: 8, fontWeight: 500 }}>{label}</div>
    <AntCheckbox.Group {...props} />
    {helperText && !error && <div style={{ marginTop: 4, fontSize: 14, color: '#495054' }}>{helperText}</div>}
    {error && <div role="alert" style={{ marginTop: 4, fontSize: 14, color: '#B81237' }}>{error}</div>}
  </div>
);

export default NswCheckbox;
