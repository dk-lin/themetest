import React from 'react';
import { InputNumber as AntInputNumber, InputNumberProps as AntInputNumberProps } from 'antd';

export interface NswInputNumberProps extends AntInputNumberProps {}

/**
 * NSW DDS InputNumber wrapper.
 * Re-exports Ant InputNumber with NSW theming applied via ConfigProvider.
 * All standard Ant InputNumber props are supported.
 */
export const NswInputNumber: React.FC<NswInputNumberProps> = (props) => {
  return <AntInputNumber {...props} />;
};

export default NswInputNumber;
