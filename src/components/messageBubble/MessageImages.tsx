import { memo } from 'react';

import EnhancedImage from '@components/EnhancedImage';
import type { ChatImage } from '@ts/Chat';
import SasImage from '@components/SasImage';

interface MessageImages {
  images: ChatImage[];
  dark?: boolean;
}

const MessageImages = ({ images, dark }: MessageImages) => {
  return (
    <div className='mt-2 flex flex-wrap gap-3'>
      {images?.map(({ imageId, aspectRatio, thumbnailUrl, filename }) => {
        const url = new URL(thumbnailUrl);

        if (url.origin === window.origin) {
          return (
            <EnhancedImage
              key={imageId}
              filename={filename}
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
            filename={filename}
            imageId={imageId}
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
