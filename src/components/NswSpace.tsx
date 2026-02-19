import React from 'react';
import { Space } from 'antd';
import type { SpaceProps } from 'antd';

export interface NswSpaceProps extends SpaceProps {
  /** Accessible label for the space group */
  'aria-label'?: string;
}

/**
 * NSW DDS styled Space component
 * Consistent spacing between elements
 */
export const NswSpace: React.FC<NswSpaceProps> & {
  Compact: typeof Space.Compact;
} = ({ 'aria-label': ariaLabel, ...props }) => {
  if (ariaLabel) {
    return (
      <div role="group" aria-label={ariaLabel}>
        <Space {...props} />
      </div>
    );
  }
  
  return <Space {...props} />;
};

NswSpace.Compact = Space.Compact;
