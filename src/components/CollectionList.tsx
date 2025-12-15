import { memo, useMemo } from 'react';
import { Virtuoso } from 'react-virtuoso';

import { LABELS } from '@constants/labels';
import useCollectionList from '@network/hooks/useCollectionList';
import { useAppSelector } from '@store';
import { collectionState } from '@store/reducers/collections';

import CollectionTile from './CollectionTile';
import CollectionTileSkeleton from './skeletons/CollectionTileSkeleton';
import { HiCollection } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@constants/routes';

const { NO_COLLECTIONS_FOUND } = LABELS;

const Header = () => {
  const navigate = useNavigate();

  return (
    <div className='mb-2 w-full px-2'>
      <button
        className='border-line flex w-full cursor-pointer flex-row items-center justify-start gap-2 rounded-lg border p-2'
        onClick={() => navigate(ROUTES.COLLECTIONS)}
      >
        <HiCollection size={18} />
        <p className='text-ink'>View Collections</p>
      </button>
    </div>
  );
};

const Footer = ({ loading }: { loading: boolean }) => {
  if (!loading) return null;

  return (
    <>
      <CollectionTileSkeleton />
      <CollectionTileSkeleton />
      <CollectionTileSkeleton />
    </>
  );
};

const EmptyPlaceholder = () => {
  return (
    <div className='text-ink-muted flex flex-1 flex-col items-center justify-center py-6'>
      <p className='text-sm'>{NO_COLLECTIONS_FOUND}</p>
    </div>
  );
};

const CollectionList = () => {
  const {
    isLoading,
    collections,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useCollectionList();

  const { newCollectionLoading } = useAppSelector(collectionState);

  const collectionsList = useMemo(() => {
    if (!newCollectionLoading) return collections;

    return [newCollectionLoading, ...collections];
  }, [collections, newCollectionLoading]);

  if (isLoading) {
    return (
      <>
        <CollectionTileSkeleton />
        <CollectionTileSkeleton />
        <CollectionTileSkeleton />
      </>
    );
  }

  return (
    <div className='flex h-full w-full flex-1 flex-col overflow-y-auto'>
      <Virtuoso
        className='scrollbar relative flex h-full w-full flex-1 flex-col overflow-y-auto'
        data={collectionsList}
        totalCount={collections.length}
        itemSize={() => 64}
        itemContent={(_, data) => {
          if (typeof data === 'boolean') return <CollectionTileSkeleton />;

          const { collectionId, name, images } = data;

          return (
            <CollectionTile
              key={collectionId}
              collectionId={collectionId}
              name={name}
              numberOfImages={images?.length}
            />
          );
        }}
        components={{
          Header,
          EmptyPlaceholder,
          Footer: () => <Footer loading={hasNextPage && isFetchingNextPage} />,
          List: (props) => (
            <div
              className='p-2'
              {...props}
            />
          ),
        }}
        endReached={() => hasNextPage && !isFetchingNextPage && fetchNextPage()}
      />
    </div>
  );
};

export default memo(CollectionList);
