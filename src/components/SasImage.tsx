import { memo } from 'react';

import useSasImage from '@network/hooks/useSasImage';

import EnhancedImage, { type EnhancedImageProps } from './EnhancedImage';

interface SasImageProps extends Omit<EnhancedImageProps, 'src'> {
  imageId: string;
}

const SasImage = ({ imageId, ...rest }: SasImageProps) => {
  const { imageUrl } = useSasImage(imageId);

  return (
    <EnhancedImage
      src={imageUrl}
      {...rest}
    />
  );
};

export default memo(SasImage);
