import React from 'react';
import { Pagination as AntPagination, PaginationProps as AntPaginationProps } from 'antd';

export interface NswPaginationProps extends AntPaginationProps {}

/**
 * NSW DDS styled Pagination component.
 */
export const NswPagination: React.FC<NswPaginationProps> = (props) => {
  return (
    <AntPagination
      showSizeChanger
      showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} items`}
      {...props}
    />
  );
};

export default NswPagination;
