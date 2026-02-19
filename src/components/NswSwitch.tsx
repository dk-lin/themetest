import React from 'react';
import { Switch as AntSwitch, SwitchProps as AntSwitchProps } from 'antd';

export interface NswSwitchProps extends AntSwitchProps {
  label: string;
  helperText?: string;
}

export const NswSwitch: React.FC<NswSwitchProps> = ({ label, helperText, id, ...props }) => {
  const switchId = id || `switch-${label.toLowerCase().replace(/\s+/g, '-')}`;
  return (
    <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
      <AntSwitch id={switchId} {...props} />
      <div>
        <label htmlFor={switchId} style={{ fontWeight: 500, cursor: 'pointer' }}>{label}</label>
        {helperText && <div style={{ fontSize: 14, color: '#495054' }}>{helperText}</div>}
      </div>
    </div>
  );
};

export default NswSwitch;
