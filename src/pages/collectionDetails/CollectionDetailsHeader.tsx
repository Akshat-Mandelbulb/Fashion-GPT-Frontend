import { memo } from 'react';
import { AiOutlineDelete } from 'react-icons/ai';
import { IoMdArrowBack } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';

import Modal from '@components/modal';
import Dialog from '@components/modal/Dialog';
import { MODAL_TYPES } from '@constants/modals';
import { ROUTES } from '@constants/routes';
import useDeleteCollection from '@network/hooks/useDeleteCollection';
import type { Collection } from '@ts/Chat';
import { combineClassnames } from '@utils';

import CollectionCoverImage from './CollectionCoverImage';

interface CollectionDetailsHeaderProps {
  isLoading: boolean;
  collection?: Collection;
}

const CollectionDetailsHeader = ({
  isLoading,
  collection,
}: CollectionDetailsHeaderProps) => {
  const { coverImage, imageCount, name, description, collectionId } =
    collection ?? {};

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

  const showMoodboardButton = imageCount && imageCount > 0;

  return (
    <header
      className={
        'relative flex w-full flex-row items-end justify-start gap-8 overflow-hidden p-10 shadow-md'
      }
    >
      <div className='absolute inset-0 z-0'>
        <div className='absolute inset-0 scale-105 transform blur-xl'>
          <CollectionCoverImage
            loading={isLoading}
            coverImage={coverImage}
            buttonClassName={(loading) => (loading ? 'bg-ink' : '')}
          />
        </div>
        <div className='absolute inset-0 bg-black/50 backdrop-blur-sm' />
        <div className='absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent' />
      </div>

      <button
        onClick={() => navigate(ROUTES.COLLECTIONS, { replace: true })}
        className='absolute top-0 left-0 z-10 cursor-pointer items-center justify-center rounded-ee-md bg-white/10 p-2 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:shadow-lg active:scale-95'
        aria-label='Back to Collections'
      >
        <IoMdArrowBack className='text-xl' />
      </button>

      <div className='pointer-events-none relative h-56 w-56 shrink-0 overflow-hidden rounded-xl border border-white/20 shadow-2xl'>
        <CollectionCoverImage
          loading={isLoading}
          coverImage={coverImage}
        />
      </div>

      <div className='relative flex h-full min-w-0 flex-1 flex-col justify-between pb-2'>
        <div className='flex w-full flex-row justify-end'>
          <button
            onClick={handleDeleteCollection}
            className='group flex items-center justify-center rounded-full bg-white/10 p-3 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-red-500/90 hover:shadow-lg active:scale-95'
            aria-label='Delete Collection'
          >
            <AiOutlineDelete className='text-xl' />
          </button>
        </div>

        <div className='flex w-full flex-col items-start gap-2'>
          <span className='text-brand text-xs font-bold tracking-widest uppercase'>
            {imageCount} {imageCount === 1 ? 'Image' : 'Images'}
          </span>

          <div className='flex w-full flex-row items-end justify-between gap-6'>
            <div className='flex flex-1 flex-col gap-2'>
              <h2 className='font-playfair text-5xl font-bold tracking-wide text-white shadow-black/50 drop-shadow-lg'>
                {name}
              </h2>
              <p className='line-clamp-2 max-w-2xl text-lg leading-relaxed font-light text-white/90'>
                {description}
              </p>
            </div>

            <button
              onClick={() => {
                if (!collectionId) return;
                Modal.open({
                  openModalType: MODAL_TYPES.MOODBOARD_MODAL,
                  childrenProps: {
                    referenceId: collectionId,
                    referenceType: 'COLLECTION',
                  },
                });
              }}
              className={combineClassnames(
                'group hover:shadow-brand/30 relative mb-1 shrink-0 overflow-hidden rounded-full bg-linear-to-r from-[#D4A88C] to-[#C49779] px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5',
                showMoodboardButton ? 'flex' : 'hidden',
              )}
            >
              <span className='relative z-10'>Generate Moodboard</span>
              <div className='absolute inset-0 z-0 translate-y-full bg-white/20 transition-transform duration-300 group-hover:translate-y-0' />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default memo(CollectionDetailsHeader);
