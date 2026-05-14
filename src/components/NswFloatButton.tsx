import React from 'react';
import { FloatButton as AntFloatButton } from 'antd';
import type { FloatButtonProps as AntFloatButtonProps } from 'antd';

export interface NswFloatButtonProps extends AntFloatButtonProps {}

export const NswFloatButton: React.FC<NswFloatButtonProps> & {
  Group: typeof AntFloatButton.Group;
  BackTop: typeof AntFloatButton.BackTop;
} = Object.assign(
  (props: NswFloatButtonProps) => <AntFloatButton {...props} />,
  { Group: AntFloatButton.Group, BackTop: AntFloatButton.BackTop }
);

export default NswFloatButton;
