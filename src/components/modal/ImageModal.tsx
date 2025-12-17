import { memo, useRef, useState } from 'react';
import { MdOutlineKeyboardBackspace } from 'react-icons/md';

import { useAppSelector } from '@store';
import { modalManager } from '@store/reducers/modals';
import type { ImageModalProps } from '@ts/modal';
import { combineClassnames } from '@utils';

import Modal from '.';
import MemoisedImage from '@components/MemoisedImage';

const ImageModal = ({ filename, src, aspectRatio }: ImageModalProps) => {
  const { modalProps } = useAppSelector(modalManager);

  const ref = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setIsLoaded(true);
  };

  const { onClose } = modalProps || {};

  const handleClose = () => {
    onClose?.();
    Modal.close();
  };

  return (
    <div
      className='flex max-h-full w-full flex-1 flex-col items-center justify-start gap-5 overflow-hidden'
      onClick={handleClose}
    >
      <div className='flex w-full shrink-0 flex-row items-center justify-start gap-4'>
        <MdOutlineKeyboardBackspace
          size={30}
          className='cursor-pointer text-white'
          role='button'
          onClick={handleClose}
        />
        <p className='text-2xl font-bold text-white'>{filename}</p>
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
          src={src}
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
