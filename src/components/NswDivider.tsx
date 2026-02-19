import React from 'react';
import { Divider } from 'antd';
import type { DividerProps } from 'antd';

export interface NswDividerProps extends DividerProps {
  'aria-label'?: string;
}

export const NswDivider: React.FC<NswDividerProps> = ({
  'aria-label': ariaLabel,
  children,
  ...props
}) => {
  if (children) {
    return (
      <div role="separator" aria-label={ariaLabel}>
        <Divider {...props}>{children}</Divider>
      </div>
    );
  }

  return (
    <div role="separator">
      <Divider {...props} />
    </div>
  );
};
