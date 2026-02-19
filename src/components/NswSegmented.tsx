import React from 'react';
import { Segmented } from 'antd';
import type { SegmentedProps } from 'antd';

export interface NswSegmentedProps extends SegmentedProps {
  /** Accessible label for the segmented control */
  'aria-label': string;
}

/**
 * NSW DDS styled Segmented component
 * Toggle between different views or options
 */
export const NswSegmented: React.FC<NswSegmentedProps> = ({
  'aria-label': ariaLabel,
  ...props
}) => {
  return (
    <div role="group" aria-label={ariaLabel}>
      <Segmented {...props} />
    </div>
  );
};
