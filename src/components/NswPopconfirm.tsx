import React from 'react';
import { Popconfirm as AntPopconfirm, PopconfirmProps as AntPopconfirmProps } from 'antd';

export interface NswPopconfirmProps extends AntPopconfirmProps {}

export const NswPopconfirm: React.FC<NswPopconfirmProps> = (props) => (
  <AntPopconfirm okText="Yes" cancelText="No" {...props} />
);

export default NswPopconfirm;
