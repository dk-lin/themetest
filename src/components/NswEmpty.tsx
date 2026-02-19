import React from 'react';
import { Empty as AntEmpty, EmptyProps as AntEmptyProps } from 'antd';

export interface NswEmptyProps extends AntEmptyProps {}

export const NswEmpty: React.FC<NswEmptyProps> = (props) => <AntEmpty {...props} />;

export default NswEmpty;
