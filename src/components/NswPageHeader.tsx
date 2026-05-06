import React from 'react';
import { Typography, Breadcrumb, Button } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { nswTokens } from '../theme/nswTokens';

const { Text } = Typography;

export interface NswPageHeaderProps {
  /** Simple breadcrumb: path segments separated by " / " */
  breadcrumb?: string;
  /** Ant Breadcrumb items for drill-down navigation */
  breadcrumbItems?: { title: React.ReactNode }[];
  /** Page title */
  title: string;
  /** Optional content rendered to the right of the title */
  extra?: React.ReactNode;
  /** Show back button (for drill-down views) */
  onBack?: () => void;
}

/**
 * NSW DDS Page Header
 *
 * Fixed height (96px), vertically centred content.
 * Supports both simple breadcrumb text and Ant Breadcrumb items for drill-down.
 */
export const NswPageHeader: React.FC<NswPageHeaderProps> = ({ breadcrumb, breadcrumbItems, title, extra, onBack }) => {
  return (
    <div style={{
      background: nswTokens.grey.white,
      padding: `0 ${nswTokens.spacing.lg}px`,
      borderBottom: '1px solid #f0f0f0',
      height: 96,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    }}>
      {breadcrumbItems ? (
        <Breadcrumb items={breadcrumbItems} style={{ marginBottom: 4 }} />
      ) : breadcrumb ? (
        <div style={{ marginBottom: 4 }}>
          {breadcrumb.split(' / ').slice(0, -1).map((p, i) => (
            <Text key={i} type="secondary" style={{ fontSize: nswTokens.typography.size.sm }}>{p} / </Text>
          ))}
          <Text style={{ fontSize: nswTokens.typography.size.sm }}>{breadcrumb.split(' / ').pop()}</Text>
        </div>
      ) : null}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: nswTokens.spacing.sm }}>
          {onBack && <Button type="text" icon={<ArrowLeftOutlined />} onClick={onBack} size="small" />}
          <Text strong style={{ fontSize: nswTokens.typography.size.xl }}>{title}</Text>
        </div>
        {extra}
      </div>
    </div>
  );
};

export default NswPageHeader;
