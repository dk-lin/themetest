import React from 'react';
import { Progress as AntProgress, ProgressProps as AntProgressProps } from 'antd';

export interface NswProgressProps extends AntProgressProps {
  label?: string;
}

export const NswProgress: React.FC<NswProgressProps> = ({ label, ...props }) => (
  <div role="progressbar" aria-valuenow={props.percent} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
    {label && <div style={{ marginBottom: 8, fontWeight: 500 }}>{label}</div>}
    <AntProgress {...props} />
  </div>
);

export default NswProgress;
