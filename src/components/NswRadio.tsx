import React from 'react';
import { Radio as AntRadio, RadioProps as AntRadioProps } from 'antd';
import type { RadioGroupProps as AntRadioGroupProps } from 'antd/es/radio';

export interface NswRadioProps extends AntRadioProps {}
export interface NswRadioGroupProps extends AntRadioGroupProps {}

export const NswRadio: React.FC<NswRadioProps> & {
  Group: React.FC<NswRadioGroupProps>;
  Button: typeof AntRadio.Button;
} = Object.assign(
  (props: NswRadioProps) => <AntRadio {...props} />,
  { Group: AntRadio.Group, Button: AntRadio.Button }
);

export const NswRadioGroup: React.FC<NswRadioGroupProps> = (props) => <AntRadio.Group {...props} />;

export default NswRadio;
