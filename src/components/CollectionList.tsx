import { memo, useMemo } from 'react';
import { Virtuoso } from 'react-virtuoso';

import { LABELS } from '@constants/labels';
import useCollectionList from '@network/hooks/useCollectionList';

import ChatCardSkeleton from './skeletons/ChatCardSkeleton';
import CollectionTile from './CollectionTile';
import CollectionTileSkeleton from './skeletons/CollectionTileSkeleton';

const { NO_COLLECTIONS_FOUND } = LABELS;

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

  const collectionsList = useMemo(() => {
    return collections;
  }, [collections]);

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
          if (typeof data === 'boolean') return <ChatCardSkeleton />;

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
          Footer: () => <Footer loading={hasNextPage && isFetchingNextPage} />,
          EmptyPlaceholder,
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
