import React from 'react';
import { Tooltip as AntTooltip, TooltipProps as AntTooltipProps } from 'antd';

export type NswTooltipProps = AntTooltipProps;

export const NswTooltip: React.FC<NswTooltipProps> = (props) => <AntTooltip {...props} />;

export default NswTooltip;
