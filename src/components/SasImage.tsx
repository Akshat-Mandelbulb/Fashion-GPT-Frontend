import { memo } from 'react';

import useSasImage from '@network/hooks/useSasImage';
import type { ChatImage } from '@ts/Chat';

import EnhancedImage, { type EnhancedImageProps } from './EnhancedImage';

interface SasImageProps extends EnhancedImageProps {
  image: ChatImage;
  className?: string;
}

const SasImage = ({ image, ...rest }: SasImageProps) => {
  const { image: sasImage } = useSasImage(image);

  return (
    <EnhancedImage
      {...rest}
      src={sasImage?.originalUrl}
      image={image}
    />
  );
};

export default memo(SasImage);
