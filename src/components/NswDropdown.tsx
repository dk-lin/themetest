import React from 'react';
import { Dropdown, Button } from 'antd';
import type { DropdownProps } from 'antd';
import { DownOutlined } from '@ant-design/icons';

export interface NswDropdownProps extends DropdownProps {
  buttonText?: string;
  'aria-label'?: string;
}

type NswDropdownType = React.FC<NswDropdownProps> & {
  Button: typeof Dropdown.Button;
};

export const NswDropdown: NswDropdownType = ({
  buttonText,
  'aria-label': ariaLabel,
  children,
  ...props
}) => {
  const trigger = children || (
    <Button aria-label={ariaLabel}>
      {buttonText || 'Actions'} <DownOutlined />
    </Button>
  );

  return (
    <Dropdown {...props}>
      {trigger}
    </Dropdown>
  );
};

NswDropdown.Button = Dropdown.Button;
