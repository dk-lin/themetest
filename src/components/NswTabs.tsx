import React from 'react';
import { Tabs as AntTabs, TabsProps as AntTabsProps } from 'antd';

export interface NswTabsProps extends AntTabsProps {}

/**
 * NSW DDS styled Tabs component.
 * Keyboard accessible with arrow key navigation.
 */
export const NswTabs: React.FC<NswTabsProps> = (props) => {
  return <AntTabs {...props} />;
};

export default NswTabs;
