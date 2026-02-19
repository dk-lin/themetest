import React from 'react';
import { Menu } from 'antd';
import type { MenuProps } from 'antd';

export interface NswMenuProps extends MenuProps {
  'aria-label': string;
}

type NswMenuType = React.FC<NswMenuProps> & {
  Item: typeof Menu.Item;
  SubMenu: typeof Menu.SubMenu;
  ItemGroup: typeof Menu.ItemGroup;
  Divider: typeof Menu.Divider;
};

export const NswMenu: NswMenuType = ({
  'aria-label': ariaLabel,
  ...props
}) => {
  return (
    <nav aria-label={ariaLabel}>
      <Menu {...props} />
    </nav>
  );
};

NswMenu.Item = Menu.Item;
NswMenu.SubMenu = Menu.SubMenu;
NswMenu.ItemGroup = Menu.ItemGroup;
NswMenu.Divider = Menu.Divider;
