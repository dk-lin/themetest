import React from 'react';
import { Radio as AntRadio, RadioProps as AntRadioProps } from 'antd';
import type { RadioGroupProps as AntRadioGroupProps } from 'antd/es/radio';

export interface NswRadioProps extends AntRadioProps {}

export interface NswRadioGroupProps extends AntRadioGroupProps {
  label: string;
  helperText?: string;
  error?: string;
}

export const NswRadio: React.FC<NswRadioProps> = (props) => <AntRadio {...props} />;

export const NswRadioGroup: React.FC<NswRadioGroupProps> = ({
  label,
  helperText,
  error,
  ...props
}) => (
  <div style={{ marginBottom: 16 }} role="radiogroup" aria-labelledby={`${label}-label`}>
    <div id={`${label}-label`} style={{ marginBottom: 8, fontWeight: 500 }}>{label}</div>
    <AntRadio.Group {...props} />
    {helperText && !error && <div style={{ marginTop: 4, fontSize: 14, color: '#495054' }}>{helperText}</div>}
    {error && <div role="alert" style={{ marginTop: 4, fontSize: 14, color: '#B81237' }}>{error}</div>}
  </div>
);

export default NswRadio;
