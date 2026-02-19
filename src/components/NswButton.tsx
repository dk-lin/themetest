import React from 'react';
import { Button as AntButton, ButtonProps as AntButtonProps } from 'antd';

export interface NswButtonProps extends Omit<AntButtonProps, 'type' | 'variant'> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
}

export const NswButton: React.FC<NswButtonProps> = ({
  variant = 'primary',
  children,
  ...props
}) => {
  const typeMap: Record<string, AntButtonProps['type']> = {
    primary: 'primary',
    secondary: 'default',
    danger: 'primary',
    ghost: 'text',
  };

  return (
    <AntButton
      type={typeMap[variant]}
      danger={variant === 'danger'}
      {...props}
    >
      {children}
    </AntButton>
  );
};

export default NswButton;
