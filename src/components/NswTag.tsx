import React from 'react';
import { Tag } from 'antd';
import type { TagProps } from 'antd';
import { nswTokens } from '../theme';

export interface NswTagProps extends TagProps {
  /** Tag variant for NSW DDS styling */
  variant?: 'default' | 'info' | 'success' | 'warning' | 'error';
}

const variantStyles: Record<string, { color: string; background: string; borderColor: string }> = {
  default: {
    color: nswTokens.grey['01'],
    background: nswTokens.grey['04'],
    borderColor: nswTokens.grey['03'],
  },
  info: {
    color: nswTokens.status.info,
    background: nswTokens.status.infoBg,
    borderColor: nswTokens.status.info,
  },
  success: {
    color: nswTokens.status.success,
    background: nswTokens.status.successBg,
    borderColor: nswTokens.status.success,
  },
  warning: {
    color: nswTokens.status.warning,
    background: nswTokens.status.warningBg,
    borderColor: nswTokens.status.warning,
  },
  error: {
    color: nswTokens.status.error,
    background: nswTokens.status.errorBg,
    borderColor: nswTokens.status.error,
  },
};

/**
 * NSW DDS styled Tag component
 * Displays categorization labels or status tags
 */
export const NswTag: React.FC<NswTagProps> & {
  CheckableTag: typeof Tag.CheckableTag;
} = ({ variant = 'default', style, ...props }) => {
  const variantStyle = variantStyles[variant];
  
  return (
    <Tag
      style={{
        color: variantStyle.color,
        backgroundColor: variantStyle.background,
        borderColor: variantStyle.borderColor,
        ...style,
      }}
      {...props}
    />
  );
};

NswTag.CheckableTag = Tag.CheckableTag;
