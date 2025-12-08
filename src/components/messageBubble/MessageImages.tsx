import { memo } from 'react';

import type { ResponseChatImage } from '@ts/api';

const MessageImages = ({ images }: { images: ResponseChatImage[] }) => {
  return (
    <div className='mt-2 flex flex-wrap gap-3'>
      {images?.map(({ url }) => (
        <div
          key={url}
          className='border-surface-hover h-48 w-48 overflow-hidden rounded-lg border'
        >
          <img
            src={url}
            alt='attached content'
            className='h-full w-full object-cover'
          />
        </div>
      ))}
    </div>
  );
};

export default memo(MessageImages);
