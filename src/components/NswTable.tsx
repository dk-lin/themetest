import React from 'react';
import { Table as AntTable, TableProps as AntTableProps } from 'antd';

export interface NswTableProps<T> extends AntTableProps<T> {
  caption?: string;
}

export function NswTable<T extends object>({ caption, ...props }: NswTableProps<T>) {
  return (
    <div role="region" aria-label={caption || 'Data table'}>
      {caption && (
        <h3 style={{ marginBottom: 16, fontSize: 18, fontWeight: 600 }}>{caption}</h3>
      )}
      <AntTable<T> {...props} />
    </div>
  );
}

NswTable.Summary = AntTable.Summary;

export default NswTable;
