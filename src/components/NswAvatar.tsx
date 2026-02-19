import React from 'react';
import { Avatar, Space } from 'antd';
import type { AvatarProps, GroupProps } from 'antd/es/avatar';

export interface NswAvatarProps extends Omit<AvatarProps, 'alt'> {
  /** Accessible alt text - required for accessibility */
  alt: string;
}

export interface NswAvatarGroupProps extends GroupProps {
  /** Accessible label for the avatar group */
  'aria-label'?: string;
}

/**
 * NSW DDS styled Avatar component
 * Displays user profile images or initials with accessibility support
 */
export const NswAvatar: React.FC<NswAvatarProps> & {
  Group: React.FC<NswAvatarGroupProps>;
} = ({ alt, ...props }) => {
  return <Avatar alt={alt} {...props} />;
};

const NswAvatarGroup: React.FC<NswAvatarGroupProps> = ({ 
  'aria-label': ariaLabel = 'User avatars',
  children,
  ...props 
}) => {
  return (
    <Space role="group" aria-label={ariaLabel}>
      <Avatar.Group {...props}>{children}</Avatar.Group>
    </Space>
  );
};

NswAvatar.Group = NswAvatarGroup;
