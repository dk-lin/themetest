import React from 'react';
import { Empty as AntEmpty, EmptyProps as AntEmptyProps } from 'antd';

export interface NswEmptyProps extends AntEmptyProps {}

export const NswEmpty: React.FC<NswEmptyProps> & {
  PRESENTED_IMAGE_SIMPLE: typeof AntEmpty.PRESENTED_IMAGE_SIMPLE;
  PRESENTED_IMAGE_DEFAULT: typeof AntEmpty.PRESENTED_IMAGE_DEFAULT;
} = Object.assign(
  (props: NswEmptyProps) => <AntEmpty {...props} />,
  {
    PRESENTED_IMAGE_SIMPLE: AntEmpty.PRESENTED_IMAGE_SIMPLE,
    PRESENTED_IMAGE_DEFAULT: AntEmpty.PRESENTED_IMAGE_DEFAULT,
  }
);

export default NswEmpty;
