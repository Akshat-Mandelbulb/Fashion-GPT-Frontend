import { memo } from 'react';

import EnhancedImage from '@components/EnhancedImage';
import SasImage from '@components/SasImage';
import type { ChatImage } from '@ts/Chat';

interface MessageImages {
  images: ChatImage[];
}

const MessageImages = ({ images }: MessageImages) => {
  return (
    <div className='mt-2 flex flex-wrap items-end justify-end gap-3'>
      {images?.map((image) => {
        const { imageId, originalUrl, isLocal } = image;

        if (isLocal) {
          return (
            <EnhancedImage
              key={imageId}
              image={image}
              src={originalUrl}
            />
          );
        }

        return (
          <SasImage
            key={imageId}
            image={image}
          />
        );
      })}
    </div>
  );
};

export default memo(MessageImages);
