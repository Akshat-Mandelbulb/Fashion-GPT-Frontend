import { useEffect, useState, type FC } from 'react';
import { BsCheckCircleFill } from 'react-icons/bs';

import { MODAL_TYPES } from '@constants/modals';
import useCollectionImage from '@network/hooks/useCollectionImage';
import useCollectionList from '@network/hooks/useCollectionList';
import useManageCollectionImage from '@network/hooks/useManageCollectionImage';
import type { Collection } from '@ts/Chat';
import type { AddToCollectionModalProps } from '@ts/modal';
import { combineClassnames } from '@utils';

import Modal from '.';
import MemoisedImage from '@components/MemoisedImage';
import CollectionCard from '@components/CollectionCard';

interface CollectionCardOverlayProps {
  selectedIds: Set<string>;
  collection: Collection;
  onClick: (collectionId: string) => void;
}

const CollectionCardOverlay = ({
  collection,
  selectedIds,
  onClick,
}: CollectionCardOverlayProps) => {
  const { collectionId } = collection;

  const checked = selectedIds.has(collectionId);

  const handleAddImageToCollection = () => {
    onClick(collectionId);
  };

  return (
    <CollectionCard
      collection={collection}
      onClick={handleAddImageToCollection}
      className='group isolate flex aspect-square h-full w-full mask-[radial-gradient(white,black)] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg'
    >
      <div
        className={combineClassnames(
          'absolute inset-0 flex items-center justify-center transition-colors duration-200',
          checked ? 'bg-brand/60 backdrop-blur-xs' : 'bg-transparent',
        )}
      >
        {checked && (
          <BsCheckCircleFill className='animate-in fade-in zoom-in text-shadow text-3xl text-white' />
        )}
      </div>
    </CollectionCard>
  );
};

const AddToCollectionModal: FC<AddToCollectionModalProps> = ({ image }) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const { data: collectionIds, isLoading } = useCollectionImage(
    image?.imageId ?? '',
  );
  const { collections } = useCollectionList();
  const { mutate: manageImage } = useManageCollectionImage();

  useEffect(() => {
    if (collectionIds) {
      setSelectedIds(new Set(collectionIds));
    }
  }, [collectionIds]);

  const toggleCollection = (collectionId: string) => {
    const nextIds = new Set(selectedIds);
    if (nextIds.has(collectionId)) {
      nextIds.delete(collectionId);
    } else {
      nextIds.add(collectionId);
    }
    setSelectedIds(nextIds);
  };

  const handleSave = () => {
    const originalIds = new Set(image.collectionIds ?? []);
    const currentIds = selectedIds;

    const collectionIdsToAdd = [...currentIds].filter(
      (id) => !originalIds.has(id),
    );
    const collectionIdsToRemove = [...originalIds].filter(
      (id) => !currentIds.has(id),
    );

    if (collectionIdsToAdd.length === 0 && collectionIdsToRemove.length === 0) {
      Modal.close();
      return;
    }

    manageImage({
      imageId: image.imageId,
      collectionIdsToAdd,
      collectionIdsToRemove,
    });

    Modal.close();
  };

  if (!image) return null;

  return (
    <div className='pointer-events-auto relative flex h-[50vh] w-full flex-col overflow-hidden rounded-t-xl bg-white shadow-2xl lg:h-full lg:max-h-[60vh] lg:w-[900px] lg:flex-row lg:rounded-xl'>
      <div className='bg-surface relative hidden w-1/3 flex-col border-r border-gray-100 p-6 lg:flex'>
        <h3 className='text-ink-muted mb-4 text-sm font-medium tracking-wider uppercase'>
          Selected Image
        </h3>
        <div className='relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg bg-gray-50'>
          <MemoisedImage
            src={image.originalUrl}
            className='max-h-full max-w-full object-contain shadow-sm'
            alt='Selected'
          />
        </div>
      </div>

      <div className='flex h-full flex-1 flex-col'>
        <div className='flex items-center justify-between border-b border-gray-100 px-4 py-3 lg:px-6 lg:py-4'>
          <h2 className='text-brand text-base font-bold lg:text-xl'>
            Add To Collection
          </h2>
          <button
            className='hover:bg-brand/10 text-brand cursor-pointer rounded-md px-2 py-1 text-xs font-medium transition-colors lg:px-3 lg:py-1.5 lg:text-sm'
            onClick={() => {
              Modal.open({ openModalType: MODAL_TYPES.CREATE_COLLECTION });
            }}
          >
            + New Collection
          </button>
        </div>

        <div className='scrollbar h-full flex-1 overflow-y-auto'>
          {isLoading ? (
            <div className='flex h-full flex-1 items-center justify-center'>
              <div className='border-brand h-8 w-8 animate-spin rounded-full border-4 border-solid border-t-transparent lg:h-12 lg:w-12' />
            </div>
          ) : (
            <div className='grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] place-items-center gap-3 p-4 lg:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] lg:gap-4'>
              {collections.map((collection) => (
                <CollectionCardOverlay
                  key={collection.collectionId}
                  collection={collection}
                  selectedIds={selectedIds}
                  onClick={toggleCollection}
                />
              ))}
            </div>
          )}
        </div>

        <div className='border-t-line flex w-full flex-row gap-3 border-t bg-gray-50/50 p-4'>
          <button
            className='text-ink flex-1 cursor-pointer rounded-lg border border-transparent bg-gray-100 py-2 text-xs font-medium transition-all duration-200 hover:border-gray-200 hover:bg-gray-200 lg:py-2.5 lg:text-sm'
            onClick={() => Modal.close()}
          >
            Cancel
          </button>
          <button
            className='bg-brand hover:bg-brand-dark flex-1 cursor-pointer rounded-lg py-2 text-xs font-medium text-white shadow-sm transition-all duration-200 hover:shadow-md lg:py-2.5 lg:text-sm'
            onClick={handleSave}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddToCollectionModal;
