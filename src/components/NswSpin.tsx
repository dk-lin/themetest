import React from 'react';
import { Spin as AntSpin, SpinProps as AntSpinProps } from 'antd';

export interface NswSpinProps extends AntSpinProps {
  label?: string;
}

export const NswSpin: React.FC<NswSpinProps> = ({ label = 'Loading...', ...props }) => (
  <AntSpin tip={label} aria-label={label} {...props} />
);

export default NswSpin;
