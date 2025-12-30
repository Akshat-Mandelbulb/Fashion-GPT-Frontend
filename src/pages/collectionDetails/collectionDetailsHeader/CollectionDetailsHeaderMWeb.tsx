import { memo } from 'react';
import { IoMdArrowBack } from 'react-icons/io';
import { FiEdit } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@constants/routes';
import type { Collection } from '@ts/Chat';

import CollectionCoverImage from '../CollectionCoverImage';

interface CollectionDetailsHeaderMWebProps {
  isLoading: boolean;
  collection?: Collection;
  onDeleteCollection: () => void;
}

const CollectionDetailsHeaderMWeb = ({
  isLoading,
  collection,
  onDeleteCollection,
}: CollectionDetailsHeaderMWebProps) => {
  const navigate = useNavigate();

  const { coverImage, imageCount, name, description, collectionId } =
    collection ?? {};

  return (
    <div className='flex h-fit w-full flex-col items-center justify-start gap-3 lg:hidden'>
      <div className='absolute inset-0 z-0'>
        <div className='absolute inset-0 scale-105 transform blur-xl'>
          <CollectionCoverImage
            loading={isLoading}
            coverImage={coverImage}
            buttonClassName={(loading) => (loading ? 'bg-ink' : '')}
          />
        </div>
        <div className='absolute inset-0 bg-black/50 backdrop-blur-sm' />
        <div className='absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent' />
      </div>

      <div className='absolute top-0 left-0 z-10 flex w-full flex-row justify-between p-4'>
        <button
          onClick={() => navigate(ROUTES.COLLECTIONS, { replace: true })}
          className='flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-300 active:scale-95'
          aria-label='Back to Collections'
        >
          <IoMdArrowBack className='text-xl' />
        </button>
        <button
          onClick={onDeleteCollection}
          className='group flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-300 active:scale-95'
          aria-label='Delete Collection'
        >
          <FiEdit className='text-lg xl:text-xl' />
        </button>
      </div>

      <div className='pointer-events-none relative h-36 w-36 shrink-0 overflow-hidden rounded-xl border border-white/20 shadow-2xl xl:h-48 xl:w-48'>
        <CollectionCoverImage
          loading={isLoading}
          coverImage={coverImage}
        />
      </div>

      <div className='relative flex h-full min-w-0 flex-1 flex-col justify-between pb-2'>
        <div className='flex w-full max-w-full flex-col items-center gap-2'>
          <span className='text-brand text-[9px] font-bold tracking-widest uppercase xl:text-xs'>
            {imageCount} {imageCount === 1 ? 'Image' : 'Images'}
          </span>

          <div className='flex w-full flex-row items-center justify-between gap-6'>
            <div className='flex flex-1 flex-col gap-2'>
              <p className='font-playfair text-2xl font-bold tracking-wide text-white shadow-black/50 drop-shadow-lg xl:text-5xl'>
                {name}
              </p>
              <p className='line-clamp-2 max-w-2xl text-center text-xs leading-relaxed font-light text-white/90'>
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(CollectionDetailsHeaderMWeb);
