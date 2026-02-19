import React from 'react';
import { List } from 'antd';
import type { ListProps, ListItemProps } from 'antd/es/list';

export interface NswListProps<T> extends ListProps<T> {
  /** Accessible label for the list */
  'aria-label'?: string;
}

export interface NswListItemProps extends ListItemProps {
  /** Accessible label for the list item */
  'aria-label'?: string;
}

/**
 * NSW DDS styled List component
 * Displays content in a structured list format
 */
export const NswList = <T extends object>({ 
  'aria-label': ariaLabel,
  ...props 
}: NswListProps<T>) => {
  return (
    <div role="list" aria-label={ariaLabel}>
      <List<T> {...props} />
    </div>
  );
};

const NswListItem: React.FC<NswListItemProps> & {
  Meta: typeof List.Item.Meta;
} = ({ 'aria-label': ariaLabel, ...props }) => {
  return <List.Item role="listitem" aria-label={ariaLabel} {...props} />;
};

NswListItem.Meta = List.Item.Meta;

NswList.Item = NswListItem;
