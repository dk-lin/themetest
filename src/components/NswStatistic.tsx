import React from 'react';
import { Statistic as AntStatistic, StatisticProps as AntStatisticProps } from 'antd';

export interface NswStatisticProps extends AntStatisticProps {}

export const NswStatistic: React.FC<NswStatisticProps> & {
  Countdown: typeof AntStatistic.Countdown;
} = Object.assign(
  (props: NswStatisticProps) => <AntStatistic {...props} />,
  { Countdown: AntStatistic.Countdown }
);

export default NswStatistic;
