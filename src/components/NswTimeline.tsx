import React from 'react';
import { Timeline as AntTimeline, TimelineProps as AntTimelineProps } from 'antd';

export interface NswTimelineProps extends AntTimelineProps {}

export const NswTimeline: React.FC<NswTimelineProps> = (props) => <AntTimeline {...props} />;

export default NswTimeline;
