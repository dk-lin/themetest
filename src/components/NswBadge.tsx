import React from 'react';
import { Badge } from 'antd';
import type { BadgeProps } from 'antd';
import { nswTokens } from '../theme';

export interface NswBadgeProps extends BadgeProps {
  'aria-label'?: string;
}

const statusColorMap: Record<string, string> = {
  success: nswTokens.status.success,
  processing: nswTokens.brand.supplementary,
  error: nswTokens.status.error,
  warning: nswTokens.status.warning,
  default: nswTokens.grey['02'],
};

export const NswBadge: React.FC<NswBadgeProps> & {
  Ribbon: typeof Badge.Ribbon;
} = ({
  'aria-label': ariaLabel,
  status,
  color,
  children,
  ...props
}) => {
  // Use status-mapped colour OR explicit colour — never both
  const resolvedColor = status ? statusColorMap[status] : color;

  return (
    <Badge
      color={resolvedColor}
      {...props}
    >
      {children && (
        <span aria-label={ariaLabel}>
          {children}
        </span>
      )}
    </Badge>
  );
};

NswBadge.Ribbon = Badge.Ribbon;
