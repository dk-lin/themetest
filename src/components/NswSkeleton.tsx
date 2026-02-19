import React from 'react';
import { Skeleton } from 'antd';
import type { SkeletonProps } from 'antd';

export interface NswSkeletonProps extends SkeletonProps {
  /** Accessible label for screen readers */
  'aria-label'?: string;
}

/**
 * NSW DDS styled Skeleton component
 * Loading placeholder for content
 */
export const NswSkeleton: React.FC<NswSkeletonProps> & {
  Button: typeof Skeleton.Button;
  Avatar: typeof Skeleton.Avatar;
  Input: typeof Skeleton.Input;
  Image: typeof Skeleton.Image;
  Node: typeof Skeleton.Node;
} = ({ 'aria-label': ariaLabel = 'Loading content', ...props }) => {
  return (
    <div aria-busy="true" aria-label={ariaLabel}>
      <Skeleton {...props} />
    </div>
  );
};

NswSkeleton.Button = Skeleton.Button;
NswSkeleton.Avatar = Skeleton.Avatar;
NswSkeleton.Input = Skeleton.Input;
NswSkeleton.Image = Skeleton.Image;
NswSkeleton.Node = Skeleton.Node;
