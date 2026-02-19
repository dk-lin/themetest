import React from 'react';
import { Result } from 'antd';
import type { ResultProps } from 'antd';

export interface NswResultProps extends ResultProps {
  /** Accessible label for the result */
  'aria-label'?: string;
}

/**
 * NSW DDS styled Result component
 * Displays operation results or status pages
 */
export const NswResult: React.FC<NswResultProps> = ({
  'aria-label': ariaLabel,
  status,
  ...props
}) => {
  const roleMap: Record<string, string> = {
    success: 'status',
    error: 'alert',
    warning: 'alert',
    info: 'status',
    '404': 'status',
    '403': 'alert',
    '500': 'alert',
  };

  return (
    <div 
      role={roleMap[status as string] || 'status'} 
      aria-label={ariaLabel}
      aria-live={status === 'error' || status === 'warning' ? 'assertive' : 'polite'}
    >
      <Result status={status} {...props} />
    </div>
  );
};
