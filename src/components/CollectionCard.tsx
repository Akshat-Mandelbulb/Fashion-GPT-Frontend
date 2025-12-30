import { BsImage } from 'react-icons/bs';

import useSasImage from '@network/hooks/useSasImage';
import type { Collection } from '@ts/Chat';
import { combineClassnames } from '@utils';

import MemoisedImage from './MemoisedImage';
import type { ReactNode } from 'react';

interface CollectionCardProps {
  collection: Collection;
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
}

const CollectionCard = ({
  collection,
  children,
  className,
  onClick,
}: CollectionCardProps) => {
  const { coverImage, name, imageCount } = collection;

  const { image: sasImage } = useSasImage(coverImage);
  return (
    <button
      className={combineClassnames(
        'relative aspect-square w-full cursor-pointer overflow-hidden rounded-xl transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl',
        className,
        !coverImage ? 'bg-gray-200' : 'bg-transparent',
      )}
      onClick={onClick}
    >
      <div className='absolute inset-0 flex items-center justify-center'>
        {coverImage ? (
          <MemoisedImage
            src={sasImage?.originalUrl}
            className='h-full w-full object-cover'
          />
        ) : (
          <BsImage
            size={100}
            className='-rotate-6 text-gray-400'
          />
        )}
      </div>
      <div className='relative flex h-full w-full flex-1 flex-col items-start justify-end bg-black/5 bg-linear-to-b from-black/10 from-50% to-black/70 to-100% p-3 md:p-4'>
        {children}
        <p className='relative text-base font-semibold text-white md:text-2xl'>
          {name}
        </p>
        <p className='relative text-xs text-gray-300 md:text-base'>
          {imageCount} images
        </p>
      </div>
    </button>
  );
};

export default CollectionCard;
