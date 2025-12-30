import { memo } from 'react';
import { AiOutlineDelete } from 'react-icons/ai';
import { IoMdArrowBack } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';

import Modal from '@components/modal';
import { MODAL_TYPES } from '@constants/modals';
import { ROUTES } from '@constants/routes';
import { combineClassnames } from '@utils';

import CollectionCoverImage from '../CollectionCoverImage';
import type { Collection } from '@ts/Chat';

interface CollectionDetailsHeaderWebProps {
  isLoading: boolean;
  collection?: Collection;
  onDeleteCollection: () => void;
  showMoodboardButton: boolean;
}

const CollectionDetailsHeaderWeb = ({
  isLoading,
  collection,
  onDeleteCollection,
  showMoodboardButton,
}: CollectionDetailsHeaderWebProps) => {
  const navigate = useNavigate();

  const { coverImage, imageCount, name, description, collectionId } =
    collection ?? {};

  return (
    <div className='hidden w-full flex-row items-end justify-start gap-8 lg:flex'>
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

      <div className='pointer-events-none relative h-36 w-36 shrink-0 overflow-hidden rounded-xl border border-white/20 shadow-2xl xl:h-48 xl:w-48'>
        <CollectionCoverImage
          loading={isLoading}
          coverImage={coverImage}
        />
      </div>

      <div className='relative flex h-full min-w-0 flex-1 flex-col justify-between pb-2'>
        <div className='flex w-full flex-row justify-end'>
          <button
            onClick={onDeleteCollection}
            className='group flex items-center justify-center rounded-full bg-white/10 p-3 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-red-500/90 hover:shadow-lg active:scale-95'
            aria-label='Delete Collection'
          >
            <AiOutlineDelete className='text-lg xl:text-xl' />
          </button>
        </div>

        <div className='flex w-full max-w-full flex-col items-start gap-2'>
          <span className='text-brand text-xss font-bold tracking-widest uppercase xl:text-xs'>
            {imageCount} {imageCount === 1 ? 'Image' : 'Images'}
          </span>

          <div className='flex w-full flex-row items-end justify-between gap-6'>
            <div className='flex flex-1 flex-col gap-2'>
              <p className='font-playfair text-3xl font-bold tracking-wide text-white shadow-black/50 drop-shadow-lg xl:text-5xl'>
                {name}
              </p>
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
    </div>
  );
};

export default memo(CollectionDetailsHeaderWeb);
