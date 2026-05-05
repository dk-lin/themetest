import React from 'react';
import { nswTokens } from '../theme/nswTokens';

/**
 * NSW DDS Status Label
 *
 * Solid-fill pill-shaped badge with reversed (white) text.
 * Matches the NSW Digital Design System Status Label component.
 * Ref: https://designsystem.nsw.gov.au/components/status-labels/index.html
 *
 * Variants:
 * - info: Blue solid (#2E5299), white text
 * - success: Green solid (#008A07), white text
 * - warning: Orange solid (#C95000), white text
 * - error: Red solid (#B81237), white text
 * - neutral: Light grey (#F2F2F2), dark text (#22272B)
 * - pending: Same as neutral
 *
 * Sizes:
 * - default: 13px semibold, 24px height, 16px horizontal padding
 * - compact: 12px semibold, 20px height, 8px horizontal padding (for tables)
 */

export type StatusType = 'success' | 'error' | 'warning' | 'info' | 'neutral' | 'pending';

export interface StatusBadgeProps {
  /** The semantic status variant */
  type: StatusType;
  /** Label text to display */
  children: React.ReactNode;
  /** Use compact size for table contexts */
  compact?: boolean;
}

const variantStyles: Record<StatusType, { bg: string; color: string }> = {
  info: { bg: nswTokens.status.info, color: nswTokens.grey.white },
  success: { bg: nswTokens.status.success, color: nswTokens.grey.white },
  warning: { bg: nswTokens.status.warning, color: nswTokens.grey.white },
  error: { bg: nswTokens.status.error, color: nswTokens.grey.white },
  neutral: { bg: nswTokens.grey.offWhite, color: nswTokens.grey['01'] },
  pending: { bg: nswTokens.grey.offWhite, color: nswTokens.grey['01'] },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ type, children, compact = false }) => {
  const { bg, color } = variantStyles[type];
  return (
    <span
      role="status"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: bg,
        color,
        borderRadius: 999,
        padding: compact ? `0 ${nswTokens.spacing.sm}px` : `0 ${nswTokens.spacing.md}px`,
        fontFamily: nswTokens.typography.fontFamily,
        fontWeight: nswTokens.typography.weight.semibold,
        fontSize: compact ? nswTokens.typography.size.xs : nswTokens.typography.size.sm,
        lineHeight: compact ? '20px' : '24px',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  );
};

export default StatusBadge;
