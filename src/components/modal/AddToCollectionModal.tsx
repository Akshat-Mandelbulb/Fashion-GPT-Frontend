import { useEffect, useState } from 'react';
import { BsCheckCircleFill, BsImage } from 'react-icons/bs';

import { MODAL_TYPES } from '@constants/modals';
import useCollectionImage from '@network/hooks/useCollectionImage';
import useCollectionList from '@network/hooks/useCollectionList';
import useManageCollectionImage from '@network/hooks/useManageCollectionImage';
import type { ChatImage, Collection } from '@ts/Chat';
import type { AddToCollectionModalProps } from '@ts/modal';
import { combineClassnames } from '@utils';

import Modal from '.';
import MemoisedImage from '@components/MemoisedImage';

interface CollectionItemProps extends Collection {
  image: ChatImage;
  onClick: (collectionId: string) => void;
}

const CollectionItem = ({
  collectionId,
  name,
  image,
  onClick,
  coverImageUrl,
  imageCount,
}: CollectionItemProps) => {
  const [checked, setChecked] = useState(() =>
    (image.collectionIds ?? []).includes(collectionId),
  );

  const handleAddImageToCollection = () => {
    onClick(collectionId);
    setChecked((check) => !check);
  };

  return (
    <button
      className={combineClassnames(
        'group relative isolate flex aspect-square w-full cursor-pointer flex-col items-center justify-end overflow-hidden rounded-xl mask-[radial-gradient(white,black)] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg',
        !coverImageUrl ? 'bg-gray-100' : 'bg-transparent',
      )}
      onClick={handleAddImageToCollection}
    >
      <div className='absolute inset-0 flex items-center justify-center'>
        {coverImageUrl ? (
          <MemoisedImage
            src={coverImageUrl}
            className='h-full w-full object-cover'
            alt={name}
          />
        ) : (
          <BsImage
            size={40}
            className='-rotate-6 text-gray-300'
          />
        )}
      </div>

      <div className='absolute inset-0 bg-linear-to-b from-transparent via-black/20 to-black/80' />

      <div className='relative z-10 flex w-full flex-col items-start justify-end p-3 text-left'>
        <p className='w-full truncate text-sm font-semibold text-white'>
          {name}
        </p>
        <p className='text-xs text-gray-300'>{imageCount} images</p>
      </div>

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
    </button>
  );
};

const AddToCollectionModal = ({ image }: AddToCollectionModalProps) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const { data: collectionIds, isLoading } = useCollectionImage(image.imageId);
  const { collections } = useCollectionList(false);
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

    manageImage(
      {
        imageId: image.imageId,
        collectionIdsToAdd,
        collectionIdsToRemove,
      },
      {
        onSuccess: () => {
          Modal.close();
        },
      },
    );
  };

  return (
    <div className='pointer-events-auto absolute flex h-full max-h-[60vh] w-[900px] overflow-hidden rounded-xl bg-white shadow-2xl'>
      <div className='bg-surface relative flex w-1/3 flex-col border-r border-gray-100 p-6'>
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
        <div className='flex items-center justify-between border-b border-gray-100 px-6 py-4'>
          <h2 className='text-brand text-xl font-bold'>Add To Collection</h2>
          <button
            className='text-brand hover:bg-brand/10 cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors'
            onClick={() => {
              Modal.open({ openModalType: MODAL_TYPES.CREATE_COLLECTION });
            }}
          >
            + New Collection
          </button>
        </div>

        <div className='scrollbar h-full flex-1 overflow-y-auto'>
          {isLoading ? (
            <div className='flex flex-1 items-center justify-center'>
              <div className='border-brand h-12 w-12 animate-spin rounded-full border-4 border-solid border-t-transparent' />
            </div>
          ) : (
            <div className='grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] place-items-center gap-4 p-4'>
              {collections.map((collection) => (
                <CollectionItem
                  key={collection.collectionId}
                  {...collection}
                  image={image}
                  onClick={toggleCollection}
                />
              ))}
            </div>
          )}
        </div>

        <div className='border-t-line flex w-full flex-row gap-3 border-t bg-gray-50/50 p-4'>
          <button
            className='text-ink flex-1 cursor-pointer rounded-lg border border-transparent bg-gray-100 py-2.5 text-sm font-medium transition-all duration-200 hover:border-gray-200 hover:bg-gray-200'
            onClick={() => Modal.close()}
          >
            Cancel
          </button>
          <button
            className='bg-brand hover:bg-brand-dark flex-1 cursor-pointer rounded-lg py-2.5 text-sm font-medium text-white transition-all duration-200 hover:shadow-md'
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
