import { useParams } from 'react-router-dom';

import EnhancedImage from '@components/EnhancedImage';
import ImageShimmer from '@components/skeletons/ImageShimmer';
import useInfiniteScroll from '@hooks/useInfiniteScroll';
import useCollection from '@network/hooks/useCollection';
import useCollectionImages from '@network/hooks/useCollectionImages';

import CollectionDetailsHeader from './CollectionDetailsHeader';

const CollectionDetail = () => {
  const { collectionId } = useParams();

  const { data: collection, isLoading: loadingCollection } = useCollection(
    collectionId!,
  );
  const {
    images,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
    isLoading: loadingImages,
    leftImages,
  } = useCollectionImages(collectionId!);

  const { lastElementRef } = useInfiniteScroll({
    hasMore: hasNextPage,
    isLoading: isFetchingNextPage || loadingImages,
    onLoadMore: fetchNextPage,
  });

  const numLoadingImages = leftImages > 5 ? 5 : leftImages;

  return (
    <div className='bg-canvas scrollbar-hidden relative flex h-full w-full flex-col overflow-y-auto'>
      <CollectionDetailsHeader
        isLoading={loadingCollection}
        collection={collection}
      />
      <main className='grid w-full grid-cols-[repeat(auto-fill,minmax(160px,1fr))] place-items-center content-start gap-2 p-8'>
        {images.map((image) => {
          return (
            <EnhancedImage
              image={image}
              src={image.originalUrl}
              className='m-1 h-full w-full rounded-lg'
            />
          );
        })}
        {Array.from({ length: numLoadingImages }).map((_, index) => {
          return (
            <ImageShimmer
              key={index}
              className='m-1 rounded-lg'
            />
          );
        })}
        {hasNextPage && <div ref={lastElementRef} />}
      </main>
    </div>
  );
};

export default CollectionDetail;
