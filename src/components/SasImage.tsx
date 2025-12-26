import { memo } from 'react';

import useSasImage from '@network/hooks/useSasImage';
import type { ChatImage } from '@ts/Chat';

import EnhancedImage from './EnhancedImage';

interface SasImageProps {
  image: ChatImage;
  className?: string;
  aspectRatio?: number;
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
