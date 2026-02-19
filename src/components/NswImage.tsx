import React from 'react';
import { Image } from 'antd';
import type { ImageProps } from 'antd';

export interface NswImageProps extends Omit<ImageProps, 'alt'> {
  /** Required alt text for accessibility */
  alt: string;
}

export interface NswImagePreviewGroupProps {
  /** Accessible label for the image group */
  'aria-label'?: string;
  /** Preview configuration */
  preview?: ImageProps['preview'];
  /** Child images */
  children: React.ReactNode;
}

export const NswImage: React.FC<NswImageProps> & {
  PreviewGroup: React.FC<NswImagePreviewGroupProps>;
} = ({ alt, ...props }) => {
  return <Image alt={alt} {...props} />;
};

const NswImagePreviewGroup: React.FC<NswImagePreviewGroupProps> = ({
  'aria-label': ariaLabel = 'Image gallery',
  children,
  ...props
}) => {
  return (
    <div role="group" aria-label={ariaLabel}>
      <Image.PreviewGroup {...props}>
        {children}
      </Image.PreviewGroup>
    </div>
  );
};

NswImage.PreviewGroup = NswImagePreviewGroup;
