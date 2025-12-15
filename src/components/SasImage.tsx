import { memo } from 'react';

import useSasImage from '@network/hooks/useSasImage';

import EnhancedImage, { type EnhancedImageProps } from './EnhancedImage';

interface SasImageProps extends Omit<EnhancedImageProps, 'src'> {
  imageId: string;
}

const SasImage = ({ imageId, ...rest }: SasImageProps) => {
  const { image } = useSasImage(imageId);

  return (
    <EnhancedImage
      {...rest}
      src={image?.url}
      filename={image?.filename ?? ''}
    />
  );
};

export default memo(SasImage);
