import React from 'react';
import { Collapse as AntCollapse, CollapseProps as AntCollapseProps } from 'antd';

export interface NswCollapseProps extends AntCollapseProps {}

export const NswCollapse: React.FC<NswCollapseProps> = (props) => <AntCollapse {...props} />;

export default NswCollapse;
