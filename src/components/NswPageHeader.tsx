import React from 'react';
import { Typography } from 'antd';
import { nswTokens } from '../theme/nswTokens';

const { Text } = Typography;

export interface NswPageHeaderProps {
  /** Breadcrumb path segments separated by " / " e.g. "Payment integrator / Operations / File management" */
  breadcrumb: string;
  /** Page title */
  title: string;
  /** Optional content rendered to the right of the title */
  extra?: React.ReactNode;
}

/**
 * NSW DDS Page Header
 *
 * Consistent page header with breadcrumb trail and title.
 * Used at the top of every page in the application.
 *
 * - Breadcrumb: 13px, path segments in secondary colour, last segment in primary
 * - Title: 18px bold
 * - Fixed min-height for layout stability
 * - White background with bottom border
 */
export const NswPageHeader: React.FC<NswPageHeaderProps> = ({ breadcrumb, title, extra }) => {
  const parts = breadcrumb.split(' / ');
  const lastPart = parts.pop();

  return (
    <div style={{
      background: nswTokens.grey.white,
      paddingTop: nswTokens.spacing.md,
      paddingBottom: nswTokens.spacing.sm,
      paddingLeft: nswTokens.spacing.lg,
      paddingRight: nswTokens.spacing.lg,
      borderBottom: '1px solid #f0f0f0',
    }}>
      <div>
        {parts.map((p, i) => (
          <Text key={i} type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>{p} / </Text>
        ))}
        <Text style={{ fontSize: nswTokens.typography.size.sm }}>{lastPart}</Text>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: nswTokens.spacing.sm }}>
        <Text strong style={{ fontSize: nswTokens.typography.size.xl }}>{title}</Text>
        {extra}
      </div>
    </div>
  );
};

export default NswPageHeader;
