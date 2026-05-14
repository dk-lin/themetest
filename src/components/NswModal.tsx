import React from 'react';
import { Modal as AntModal, ModalProps as AntModalProps } from 'antd';

export interface NswModalProps extends AntModalProps {}

/**
 * NSW DDS styled Modal with accessibility defaults.
 * Exposes all Ant Modal static methods (confirm, info, success, error, warning).
 */
export const NswModal: React.FC<NswModalProps> & {
  confirm: typeof AntModal.confirm;
  info: typeof AntModal.info;
  success: typeof AntModal.success;
  error: typeof AntModal.error;
  warning: typeof AntModal.warning;
  destroyAll: typeof AntModal.destroyAll;
} = Object.assign(
  ({ children, ...props }: NswModalProps) => (
    <AntModal centered destroyOnHidden {...props}>{children}</AntModal>
  ),
  {
    confirm: AntModal.confirm,
    info: AntModal.info,
    success: AntModal.success,
    error: AntModal.error,
    warning: AntModal.warning,
    destroyAll: AntModal.destroyAll,
  }
);

export default NswModal;
