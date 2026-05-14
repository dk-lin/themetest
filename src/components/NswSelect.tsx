import React from 'react';
import { Select as AntSelect, SelectProps as AntSelectProps } from 'antd';

export interface NswSelectProps extends AntSelectProps {}

/**
 * NSW DDS Select wrapper.
 * Re-exports Ant Select with NSW theming applied via ConfigProvider.
 */
export const NswSelect: React.FC<NswSelectProps> & {
  Option: typeof AntSelect.Option;
  OptGroup: typeof AntSelect.OptGroup;
} = Object.assign(
  (props: NswSelectProps) => <AntSelect {...props} />,
  { Option: AntSelect.Option, OptGroup: AntSelect.OptGroup }
);

export default NswSelect;
