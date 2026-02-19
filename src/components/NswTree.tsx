import React from 'react';
import { Tree } from 'antd';
import type { TreeProps, DirectoryTreeProps } from 'antd/es/tree';

export interface NswTreeProps extends TreeProps {
  /** Accessible label for the tree */
  'aria-label': string;
}

export interface NswDirectoryTreeProps extends DirectoryTreeProps {
  /** Accessible label for the directory tree */
  'aria-label': string;
}

/**
 * NSW DDS styled Tree component
 * Displays hierarchical data in a tree structure
 */
export const NswTree: React.FC<NswTreeProps> & {
  DirectoryTree: React.FC<NswDirectoryTreeProps>;
} = ({ 'aria-label': ariaLabel, ...props }) => {
  return (
    <div role="tree" aria-label={ariaLabel}>
      <Tree {...props} />
    </div>
  );
};

const NswDirectoryTree: React.FC<NswDirectoryTreeProps> = ({ 
  'aria-label': ariaLabel, 
  ...props 
}) => {
  return (
    <div role="tree" aria-label={ariaLabel}>
      <Tree.DirectoryTree {...props} />
    </div>
  );
};

NswTree.DirectoryTree = NswDirectoryTree;
