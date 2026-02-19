import React from 'react';
import { Card as AntCard, CardProps as AntCardProps } from 'antd';

export interface NswCardProps extends AntCardProps {}

export const NswCard: React.FC<NswCardProps> = (props) => <AntCard {...props} />;

export default NswCard;
