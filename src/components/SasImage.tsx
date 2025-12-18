import { memo } from 'react';

import useSasImage from '@network/hooks/useSasImage';

import EnhancedImage, { type EnhancedImageProps } from './EnhancedImage';
import type { ChatImage } from '@ts/Chat';

interface SasImageProps extends Omit<EnhancedImageProps, 'src'> {
  image: ChatImage;
}

const SasImage = ({ image, ...rest }: SasImageProps) => {
  const { image: sasImage } = useSasImage(image.imageId);

  return (
    <EnhancedImage
      {...rest}
      src={sasImage?.originalUrl}
      image={image}
    />
  );
};

export default memo(SasImage);
