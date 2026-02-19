import React from 'react';
import { Steps as AntSteps, StepsProps as AntStepsProps } from 'antd';

export interface NswStepsProps extends AntStepsProps {}

export const NswSteps: React.FC<NswStepsProps> = (props) => <AntSteps {...props} />;

export default NswSteps;
