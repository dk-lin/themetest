import React from 'react';
import { Divider } from 'antd';
import type { DividerProps } from 'antd';

export interface NswDividerProps extends DividerProps {
  'aria-label'?: string;
}

export const NswDivider: React.FC<NswDividerProps> = ({
  'aria-label': ariaLabel,
  ...props
}) => {
  return <Divider aria-label={ariaLabel} {...props} />;
};
