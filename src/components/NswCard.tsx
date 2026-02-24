import React from 'react';
import { Card as AntCard, CardProps as AntCardProps } from 'antd';

export interface NswCardProps extends AntCardProps {}

export const NswCard: React.FC<NswCardProps> & {
  Meta: typeof AntCard.Meta;
  Grid: typeof AntCard.Grid;
} = Object.assign(
  (props: NswCardProps) => <AntCard {...props} />,
  { Meta: AntCard.Meta, Grid: AntCard.Grid }
);

export default NswCard;
