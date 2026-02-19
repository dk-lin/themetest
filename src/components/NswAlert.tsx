import React from 'react';
import { Alert as AntAlert, AlertProps as AntAlertProps } from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';

export interface NswAlertProps extends Omit<AntAlertProps, 'type'> {
  /** Alert type determines styling and icon */
  type: 'success' | 'error' | 'warning' | 'info';
}

const iconMap = {
  success: <CheckCircleOutlined />,
  error: <CloseCircleOutlined />,
  warning: <ExclamationCircleOutlined />,
  info: <InfoCircleOutlined />,
};

/**
 * NSW DDS styled Alert component.
 * Always shows icon to avoid relying on color alone.
 */
export const NswAlert: React.FC<NswAlertProps> = ({ type, ...props }) => {
  return (
    <AntAlert
      type={type}
      icon={iconMap[type]}
      showIcon
      {...props}
    />
  );
};

export default NswAlert;
