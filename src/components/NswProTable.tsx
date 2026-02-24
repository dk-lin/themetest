import React from 'react';
import ProTable from '@ant-design/pro-table';
import type { ProTableProps, ProColumns } from '@ant-design/pro-table';

export type { ProColumns };

export type NswProTableProps<T extends Record<string, any>> = ProTableProps<T, Record<string, any>>;

/**
 * NSW DDS styled ProTable — matches NswTable cell padding and header styling.
 * ProTable defaults to 'middle' size (8px padding). We override to 'large' to
 * match the standard NswTable cell padding (16px).
 */
export function NswProTable<T extends Record<string, any>>(props: NswProTableProps<T>) {
  const { search, ...rest } = props;
  const resolvedSearch = search === false ? false : { labelWidth: 'auto' as const, ...(typeof search === 'object' ? search : {}) };

  return (
    <div role="region" aria-label={typeof props.headerTitle === 'string' ? props.headerTitle : 'Data table'}>
      <ProTable<T> defaultSize="large" search={resolvedSearch} {...rest} />
    </div>
  );
}

export default NswProTable;
