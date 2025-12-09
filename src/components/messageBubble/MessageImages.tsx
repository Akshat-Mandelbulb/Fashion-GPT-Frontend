import { memo } from 'react';

import EnhancedImage from '@components/EnhancedImage';
import type { ChatImage } from '@ts/Chat';

interface MessageImages {
  images: ChatImage[];
  dark?: boolean;
}

const MessageImages = ({ images, dark }: MessageImages) => (
  <div className='mt-2 flex flex-wrap gap-3'>
    {images?.map(({ imageId, thumbnailUrl, aspectRatio }) => (
      <EnhancedImage
        key={imageId}
        src={thumbnailUrl}
        aspectRatio={aspectRatio}
        alt='attached content'
        className='h-48 w-fit overflow-hidden rounded-lg object-contain'
        loading='lazy'
        dark={dark}
      />
    ))}
  </div>
);

export default memo(MessageImages);
