import { message } from 'antd';
import type { MessageInstance } from 'antd/es/message/interface';

/**
 * NSW DDS Message service wrapper.
 * Re-exports Ant message API for toast notifications.
 */
export const NswMessage: typeof message = message;

export default NswMessage;
