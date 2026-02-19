import React from 'react';
import { Tag } from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';

export type StatusType = 'success' | 'error' | 'warning' | 'info' | 'pending';

export interface StatusBadgeProps {
  type: StatusType;
  children: React.ReactNode;
}

const config: Record<StatusType, { color: string; bg: string; icon: React.ReactNode }> = {
  success: { color: '#008A07', bg: '#E5F6E6', icon: <CheckCircleOutlined /> },
  error: { color: '#B81237', bg: '#F7E7EB', icon: <CloseCircleOutlined /> },
  warning: { color: '#C95000', bg: '#FBEEE5', icon: <ExclamationCircleOutlined /> },
  info: { color: '#2E5299', bg: '#EAEDF4', icon: <InfoCircleOutlined /> },
  pending: { color: '#495054', bg: '#EBEBEB', icon: <ClockCircleOutlined /> },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ type, children }) => {
  const { color, bg, icon } = config[type];
  return (
    <Tag
      icon={icon}
      style={{ color, backgroundColor: bg, border: 'none', borderRadius: 4, padding: '4px 12px' }}
      role="status"
    >
      {children}
    </Tag>
  );
};

export default StatusBadge;
