import React from 'react';
import { Typography } from 'antd';

const { Title, Text, Paragraph, Link } = Typography;

export interface NswTypographyProps {
  children?: React.ReactNode;
}

/**
 * NSW DDS Typography wrapper - exports Ant Design Typography components
 * with NSW theming applied via ConfigProvider.
 */
export const NswTypography: React.FC<NswTypographyProps> = ({ children }) => (
  <Typography>{children}</Typography>
);

// Re-export Typography sub-components
export { Title as NswTitle, Text as NswText, Paragraph as NswParagraph, Link as NswLink };

export default NswTypography;
