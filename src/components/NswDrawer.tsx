import React from 'react';
import { Drawer as AntDrawer, DrawerProps as AntDrawerProps } from 'antd';

export interface NswDrawerProps extends AntDrawerProps {}

export const NswDrawer: React.FC<NswDrawerProps> = ({ children, ...props }) => (
  <AntDrawer destroyOnClose {...props}>
    {children}
  </AntDrawer>
);

export default NswDrawer;
