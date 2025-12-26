import { memo } from 'react';

import EnhancedImage from '@components/EnhancedImage';
import SasImage from '@components/SasImage';
import type { ChatImage } from '@ts/Chat';

interface MessageImages {
  images: ChatImage[];
}

const MessageImages = ({ images }: MessageImages) => {
  return (
    <div className='mt-2 flex flex-wrap gap-3'>
      {images?.map((image) => {
        const { imageId, aspectRatio, originalUrl } = image;
        const url = new URL(originalUrl);

        if (url.origin.startsWith('blob:')) {
          return (
            <EnhancedImage
              key={imageId}
              image={image}
              src={originalUrl}
              aspectRatio={aspectRatio}
              className='h-48 w-fit overflow-hidden rounded-lg object-contain'
            />
          );
        }

        return (
          <SasImage
            key={imageId}
            image={image}
            aspectRatio={aspectRatio}
            className='h-48 w-fit overflow-hidden rounded-lg object-contain'
          />
        );
      })}
    </div>
  );
};

export default memo(MessageImages);
