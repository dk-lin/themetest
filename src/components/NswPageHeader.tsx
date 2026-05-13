import React from 'react';
import { Typography, Breadcrumb, Button, Tabs } from 'antd';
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
  /** Optional tabs rendered below the title (Ant Tabs items) */
  tabItems?: { key: string; label: React.ReactNode }[];
  /** Active tab key */
  activeTab?: string;
  /** Tab change handler */
  onTabChange?: (key: string) => void;
}

/**
 * NSW DDS Page Header
 *
 * Consistent page header with breadcrumb, title, and optional tabs.
 * Content is top-aligned with fixed padding for positional stability.
 */
export const NswPageHeader: React.FC<NswPageHeaderProps> = ({ breadcrumb, breadcrumbItems, title, extra, onBack, tabItems, activeTab, onTabChange }) => {
  return (
    <div style={{
      background: nswTokens.grey.white,
      padding: `${nswTokens.spacing.md}px ${nswTokens.spacing.lg}px ${tabItems ? 0 : nswTokens.spacing.sm}px`,
      borderBottom: tabItems ? 'none' : '1px solid #f0f0f0',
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
      {tabItems && (
        <Tabs
          activeKey={activeTab}
          onChange={onTabChange}
          items={tabItems}
          style={{ marginTop: nswTokens.spacing.sm, marginBottom: 0 }}
        />
      )}
    </div>
  );
};

export default NswPageHeader;
