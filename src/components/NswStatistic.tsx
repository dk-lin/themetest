import React from 'react';
import { Statistic as AntStatistic, StatisticProps as AntStatisticProps } from 'antd';

export interface NswStatisticProps extends AntStatisticProps {}

export const NswStatistic: React.FC<NswStatisticProps> = (props) => <AntStatistic {...props} />;

export default NswStatistic;
