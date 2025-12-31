import { memo } from 'react';

import Modal from '@components/modal';
import { MODAL_TYPES } from '@constants/modals';
import type { Collection } from '@ts/Chat';

import CollectionDetailsHeaderWeb from './CollectionDetailsHeaderWeb';
import CollectionDetailsHeaderMWeb from './CollectionDetailsHeaderMWeb';

interface CollectionDetailsHeaderProps {
  isLoading: boolean;
  collection?: Collection;
}

const CollectionDetailsHeader = ({
  isLoading,
  collection,
}: CollectionDetailsHeaderProps) => {
  const { imageCount, collectionId } = collection ?? {};

  const handleDeleteCollection = () => {
    if (collectionId) {
      Modal.open({
        openModalType: MODAL_TYPES.DELETE_COLLECTION,
        childrenProps: { collectionId },
        classNames: {
          container: 'p-0 w-full sm:items-center',
        },
      });
    }
  };

  const showMoodboardButton = !!imageCount && imageCount > 0;

  return (
    <header
      className={
        'relative flex h-fit w-full overflow-hidden p-6 shadow-md lg:p-10'
      }
    >
      <CollectionDetailsHeaderWeb
        isLoading={isLoading}
        collection={collection}
        onDeleteCollection={handleDeleteCollection}
        showMoodboardButton={showMoodboardButton}
      />
      <CollectionDetailsHeaderMWeb
        isLoading={isLoading}
        collection={collection}
        onDeleteCollection={handleDeleteCollection}
      />
    </header>
  );
};

export default memo(CollectionDetailsHeader);
