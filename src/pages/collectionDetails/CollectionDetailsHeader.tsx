import { memo } from 'react';

import type { Collection } from '@ts/Chat';

import CollectionCoverImage from './CollectionCoverImage';

interface CollectionDetailsHeaderProps {
  isLoading: boolean;
  collection?: Collection;
}

const CollectionDetailsHeader = ({
  isLoading,
  collection,
}: CollectionDetailsHeaderProps) => {
  const { coverImageId, imageCount, name, description } = collection ?? {};
  return (
    <header
      className={
        'relative flex h-72 w-full flex-row items-end justify-start gap-5 p-12 pr-40 shadow-xs'
      }
    >
      <div className='absolute inset-0 z-0 blur-xs'>
        <CollectionCoverImage
          loading={isLoading}
          coverImageId={coverImageId}
          buttonClassName={(loading) => (loading ? 'bg-ink' : '')}
        />
        <div className='absolute inset-0 z-0 bg-black/60' />
      </div>
      <div className='relative h-48 w-48 overflow-hidden rounded-lg border border-gray-200'>
        <CollectionCoverImage
          loading={isLoading}
          coverImageId={coverImageId}
        />
      </div>
      <div className='relative flex h-full min-w-0 flex-1 flex-col items-start justify-end'>
        <p className='text-gray-300'>{imageCount} images</p>
        <h2 className='text-4xl font-bold text-white'>{name}</h2>
        <p className='w-full wrap-break-word text-gray-300'>{description}</p>
      </div>
    </header>
  );
};

export default memo(CollectionDetailsHeader);
