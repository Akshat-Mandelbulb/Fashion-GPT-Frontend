import { memo } from 'react';

import EnhancedImage from '@components/EnhancedImage';
import SasImage from '@components/SasImage';
import type { ChatImage } from '@ts/Chat';

interface MessageImages {
  images: ChatImage[];
  dark?: boolean;
}

const MessageImages = ({ images, dark }: MessageImages) => {
  return (
    <div className='mt-2 flex flex-wrap gap-3'>
      {images?.map((image) => {
        const { imageId, aspectRatio, thumbnailUrl } = image;
        const url = new URL(thumbnailUrl);

        if (url.origin === window.origin) {
          return (
            <EnhancedImage
              key={imageId}
              image={image}
              src={thumbnailUrl}
              aspectRatio={aspectRatio}
              className='h-48 w-fit overflow-hidden rounded-lg object-contain'
              loading='lazy'
              dark={dark}
            />
          );
        }

        return (
          <SasImage
            key={imageId}
            image={image}
            aspectRatio={aspectRatio}
            className='h-48 w-fit overflow-hidden rounded-lg object-contain'
            loading='lazy'
            dark={dark}
          />
        );
      })}
    </div>
  );
};

export default memo(MessageImages);
