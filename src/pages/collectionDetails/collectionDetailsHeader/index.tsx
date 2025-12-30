import { memo } from 'react';
import { useNavigate } from 'react-router-dom';

import Dialog from '@components/modal/Dialog';
import { ROUTES } from '@constants/routes';
import useDeleteCollection from '@network/hooks/useDeleteCollection';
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

  const navigate = useNavigate();
  const { mutateAsync } = useDeleteCollection();

  const handleDelete = async () => {
    if (!collectionId) return;

    try {
      await mutateAsync(collectionId);
      navigate(ROUTES.COLLECTIONS, { replace: true });
    } catch (error) {
      console.error(`Error deleting collection: ${error}`);
    } finally {
      Dialog.close();
    }
  };

  const handleDeleteCollection = () => {
    Dialog.open({
      title: 'Delete Collection',
      label: 'Are you sure you want to delete this collection?',
      cancelLabel: 'Cancel',
      confirmLabel: 'Delete',
      onCancel: () => Dialog.close(),
      onConfirm: () => handleDelete(),
      classNames: {
        confirm: 'bg-red-600 text-white hover:bg-red-700 hover:shadow-lg',
      },
    });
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
