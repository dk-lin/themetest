import React from 'react';
import { Button as AntButton, ButtonProps as AntButtonProps } from 'antd';

export interface NswButtonProps extends AntButtonProps {}

/**
 * NSW DDS Button wrapper.
 * Re-exports Ant Button with NSW theming applied via ConfigProvider.
 * All standard Ant Button props are supported.
 */
export const NswButton: React.FC<NswButtonProps> = (props) => {
  return <AntButton {...props} />;
};

export default NswButton;
