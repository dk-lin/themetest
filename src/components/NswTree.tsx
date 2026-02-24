import React from 'react';
import { Tree } from 'antd';
import type { TreeProps, DirectoryTreeProps } from 'antd/es/tree';

export interface NswTreeProps extends TreeProps {
  'aria-label': string;
}

export interface NswDirectoryTreeProps extends DirectoryTreeProps {
  'aria-label': string;
}

export const NswTree: React.FC<NswTreeProps> & {
  DirectoryTree: React.FC<NswDirectoryTreeProps>;
} = ({ 'aria-label': ariaLabel, ...props }) => {
  return <Tree aria-label={ariaLabel} {...props} />;
};

const NswDirectoryTree: React.FC<NswDirectoryTreeProps> = ({
  'aria-label': ariaLabel,
  ...props
}) => {
  return <Tree.DirectoryTree aria-label={ariaLabel} {...props} />;
};

NswTree.DirectoryTree = NswDirectoryTree;
