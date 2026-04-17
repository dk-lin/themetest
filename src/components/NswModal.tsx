import React from 'react';
import { Modal as AntModal, ModalProps as AntModalProps } from 'antd';

export interface NswModalProps extends AntModalProps {
  /** Accessible title (required) */
  title: React.ReactNode;
}

/**
 * NSW DDS styled Modal with accessibility defaults.
 * Focus is automatically trapped and returned on close.
 */
export const NswModal: React.FC<NswModalProps> = ({ children, ...props }) => {
  return (
    <AntModal
      centered
      destroyOnHidden
      {...props}
    >
      {children}
    </AntModal>
  );
};

export default NswModal;
