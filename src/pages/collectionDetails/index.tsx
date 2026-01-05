import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import SasImage from '@components/SasImage';
import ImageShimmer from '@components/skeletons/ImageShimmer';
import { ROUTES } from '@constants/routes';
import useInfiniteScroll from '@hooks/useInfiniteScroll';
import useCollection from '@network/hooks/useCollection';
import useCollectionImages from '@network/hooks/useCollectionImages';
import { setCurrentCollectionId } from '@store/reducers/collections';
import { useAppDispatch } from '@store';

import CollectionDetailsHeader from './CollectionDetailsHeader';

const CollectionDetail = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { collectionId } = useParams();

  const {
    data: collection,
    isLoading: loadingCollection,
    error: collectionError,
  } = useCollection(collectionId!);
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

  useEffect(() => {
    if (collectionError && collectionError.status === 404) {
      navigate(ROUTES.COLLECTIONS, { replace: true });
    }
  }, [collectionError]);

  useEffect(() => {
    dispatch(setCurrentCollectionId(collectionId));
    return () => {
      dispatch(setCurrentCollectionId());
    };
  }, []);

  return (
    <div className='bg-canvas scrollbar-hidden relative flex h-fit min-h-dvh w-full flex-col'>
      <CollectionDetailsHeader
        isLoading={loadingCollection}
        collection={collection}
      />
      <main className='grid w-full grid-cols-[repeat(auto-fill,minmax(160px,1fr))] place-items-center content-start gap-4 p-4 lg:gap-8 lg:p-8'>
        {images.map((image) => {
          return (
            <SasImage
              key={image.imageId}
              image={image}
              buttonClassName='w-full h-full aspect-square lg:w-full lg:h-full'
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
