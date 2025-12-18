import { memo, useRef, useState, type MouseEvent } from 'react';
import { MdOutlineKeyboardBackspace } from 'react-icons/md';

import MemoisedImage from '@components/MemoisedImage';
import { MODAL_TYPES } from '@constants/modals';
import { useAppSelector } from '@store';
import { modalManager } from '@store/reducers/modals';
import type { ChatImage } from '@ts/Chat';
import { combineClassnames } from '@utils';

import Modal from '.';

const ImageModal = ({ image }: { image: ChatImage }) => {
  const { filename, originalUrl, aspectRatio } = image;
  const { modalProps } = useAppSelector(modalManager);

  const ref = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const { onClose } = modalProps || {};

  const handleClose = () => {
    onClose?.();
    Modal.close();
  };

  const handleAddToCollection = (e: MouseEvent) => {
    e.stopPropagation();
    Modal.open({
      openModalType: MODAL_TYPES.ADD_TO_COLLECTION,
      childrenProps: { image },
    });
  };

  return (
    <div
      className='flex max-h-full w-full flex-1 flex-col items-center justify-start gap-5 overflow-hidden'
      onClick={handleClose}
    >
      <div className='flex w-full shrink-0 flex-row items-center justify-between'>
        <div className='flex flex-row items-center justify-start gap-2'>
          <MdOutlineKeyboardBackspace
            size={30}
            className='cursor-pointer text-white'
            role='button'
            onClick={handleClose}
          />
          <p className='text-2xl font-bold text-white'>{filename}</p>
        </div>
        <button
          className='cursor-pointer rounded-full bg-white px-4 py-2 text-sm font-semibold text-black'
          onClick={handleAddToCollection}
        >
          Add to collection
        </button>
      </div>
      <div
        className={combineClassnames(
          'min-h-0 w-auto max-w-full flex-1 rounded-xl',
          !isLoaded ? 'image-shimmer' : '',
        )}
        style={{ aspectRatio }}
        onClick={(e) => e.stopPropagation()}
      >
        <MemoisedImage
          ref={ref}
          src={originalUrl}
          className={combineClassnames(
            'h-full w-full rounded-xl object-contain',
            isLoaded ? 'opacity-100' : 'opacity-0',
          )}
          onLoad={handleLoad}
        />
      </div>
    </div>
  );
};

export default memo(ImageModal);
