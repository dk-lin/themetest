import React from 'react';
import { Descriptions as AntDescriptions, DescriptionsProps as AntDescriptionsProps } from 'antd';

export type NswDescriptionsProps = AntDescriptionsProps;

type NswDescriptionsType = React.FC<NswDescriptionsProps> & {
  Item: typeof AntDescriptions.Item;
};

export const NswDescriptions: NswDescriptionsType = (props) => <AntDescriptions {...props} />;
NswDescriptions.Item = AntDescriptions.Item;

export default NswDescriptions;
