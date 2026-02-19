import React from 'react';
import { Breadcrumb as AntBreadcrumb, BreadcrumbProps as AntBreadcrumbProps } from 'antd';
import { HomeOutlined } from '@ant-design/icons';

export interface NswBreadcrumbProps extends AntBreadcrumbProps {
  /** Include home icon as first item */
  showHome?: boolean;
}

/**
 * NSW DDS styled Breadcrumb navigation.
 */
export const NswBreadcrumb: React.FC<NswBreadcrumbProps> = ({
  showHome = true,
  items = [],
  ...props
}) => {
  const breadcrumbItems = showHome
    ? [{ href: '/', title: <HomeOutlined aria-label="Home" /> }, ...items]
    : items;

  return (
    <nav aria-label="Breadcrumb">
      <AntBreadcrumb items={breadcrumbItems} {...props} />
    </nav>
  );
};

export default NswBreadcrumb;
