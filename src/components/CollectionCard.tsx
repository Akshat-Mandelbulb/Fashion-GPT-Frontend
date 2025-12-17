import { BsImage } from 'react-icons/bs';

import type { Collection } from '@ts/Chat';
import { combineClassnames } from '@utils';

import MemoisedImage from './MemoisedImage';

const CollectionCard = ({ name, coverImageUrl, imageCount }: Collection) => {
  return (
    <button
      className={combineClassnames(
        'relative h-64 w-64 cursor-pointer overflow-hidden rounded-xl transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl',
        !coverImageUrl ? 'bg-gray-200' : 'bg-transparent',
      )}
    >
      <div className='absolute inset-0 flex items-center justify-center'>
        {coverImageUrl ? (
          <MemoisedImage
            src={coverImageUrl}
            className='h-full w-full object-fill'
          />
        ) : (
          <BsImage
            size={100}
            className='-rotate-6 text-gray-400'
          />
        )}
      </div>
      <div className='relative flex h-full w-full flex-1 flex-col items-start justify-end bg-black/5 bg-linear-to-b from-black/10 from-50% to-black/70 to-100% p-4'>
        <p className='text-2xl font-semibold text-white'>{name}</p>
        <p className='text-gray-300'>{imageCount} images</p>
      </div>
    </button>
  );
};

export default CollectionCard;
