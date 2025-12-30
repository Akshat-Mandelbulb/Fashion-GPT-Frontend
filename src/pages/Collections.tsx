import { Activity, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoIosArrowBack, IoMdAdd } from 'react-icons/io';

import BoxWithLidIcon from '@assets/svg/BoxWithLidIcon';
import Modal from '@components/modal';
import CollectionCardSkeleton from '@components/skeletons/CollectionCardSkeleton';
import CollectionCard from '@components/CollectionCard';
import { MODAL_TYPES } from '@constants/modals';
import { ROUTES } from '@constants/routes';
import useInfiniteScroll from '@hooks/useInfiniteScroll';
import useCollectionList from '@network/hooks/useCollectionList';
import {
  collectionState,
  setIsViewAllCollectionScreen,
} from '@store/reducers/collections';
import { useAppDispatch, useAppSelector } from '@store';

const EmptyPlaceholder = () => {
  return (
    <div className='flex flex-1 flex-col items-center justify-center gap-4 pb-5'>
      <BoxWithLidIcon className='text-ink-muted h-40 w-40' />
      <div className='flex flex-col items-center justify-center'>
        <p className='text-ink-muted text-4xl font-bold tracking-tight'>
          No Collections Yet
        </p>
        <p className='text-ink-muted'>
          Start building your first collection now
        </p>
      </div>
    </div>
  );
};

const Collections = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    isLoading,
    isSuccess,
    collections,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    leftCollections,
  } = useCollectionList();

  const { lastElementRef } = useInfiniteScroll({
    hasMore: hasNextPage,
    isLoading: isFetchingNextPage,
    onLoadMore: fetchNextPage,
  });

  const { newCollectionLoading } = useAppSelector(collectionState);

  const collectionsList = useMemo(() => {
    if (isLoading) return Array.from({ length: 5 }).map(() => true);

    if (!newCollectionLoading) return collections;

    return [newCollectionLoading, ...collections];
  }, [collections, newCollectionLoading, isLoading]);

  const isEmptyList = isSuccess && !collectionsList.length;
  const numLoadingCollections = leftCollections > 5 ? 5 : leftCollections;

  useEffect(() => {
    refetch();
    dispatch(setIsViewAllCollectionScreen(true));
    return () => {
      dispatch(setIsViewAllCollectionScreen(false));
    };
  }, []);

  return (
    <div className='bg-canvas relative flex h-full flex-1 flex-col pt-6'>
      <header className='border-b-line flex flex-row items-center justify-start gap-5 border-b px-6 pb-5'>
        <IoIosArrowBack
          size={24}
          className='text-brand-dark hidden cursor-pointer'
          role='button'
          onClick={() => navigate(-1)}
        />
        <p className='text-brand flex-1 text-3xl font-bold'>Your Collections</p>
        <button
          className='bg-brand flex cursor-pointer flex-row items-center justify-center gap-2 rounded-lg px-5 py-2.5'
          onClick={() =>
            Modal.open({ openModalType: MODAL_TYPES.CREATE_COLLECTION })
          }
        >
          <IoMdAdd
            size={18}
            className='text-white'
          />
          <p className='text-white'>New Collection</p>
        </button>
      </header>
      <main className='scrollbar flex w-full flex-1 flex-col overflow-y-auto'>
        <Activity mode={!isEmptyList ? 'hidden' : 'visible'}>
          <EmptyPlaceholder />
        </Activity>
        <Activity mode={isEmptyList ? 'hidden' : 'visible'}>
          <div className='grid w-full grid-cols-[repeat(auto-fill,minmax(256px,1fr))] place-items-center content-start gap-5 px-6 pt-5 pb-6'>
            {collectionsList.map((data, index) => {
              if (typeof data === 'boolean')
                return <CollectionCardSkeleton key={index} />;

              const { collectionId } = data;

              return (
                <CollectionCard
                  key={collectionId}
                  collection={data}
                  onClick={() =>
                    navigate(ROUTES.COLLECTIONS + `/${collectionId}`)
                  }
                />
              );
            })}
            {Array.from({ length: numLoadingCollections }).map((_, index) => {
              return <CollectionCardSkeleton key={index} />;
            })}
            {hasNextPage && <div ref={lastElementRef} />}
          </div>
        </Activity>
      </main>
    </div>
  );
};

export default Collections;
