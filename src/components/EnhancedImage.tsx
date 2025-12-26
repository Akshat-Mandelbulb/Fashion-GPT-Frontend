import React, {
  memo,
  useCallback,
  useRef,
  useState,
  type MouseEvent,
  type SyntheticEvent,
} from 'react';
import { MdOutlineAddToPhotos } from 'react-icons/md';

import { MODAL_TYPES } from '@constants/modals';
import type { ChatImage } from '@ts/Chat';
import { combineClassnames } from '@utils';

import Modal from './modal';
import MemoisedImage from './MemoisedImage';

export interface EnhancedImageProps {
  image: ChatImage;
  src?: string;
  className?: string;
  onLoad?: (e: SyntheticEvent<HTMLImageElement, Event>) => void;
  buttonClassName?: string;
  loadingButtonClassName?: (loading?: boolean) => string;
  aspectRatio?: number;
}

const EnhancedImage = ({
  src,
  image,
  aspectRatio,
  buttonClassName,
  loadingButtonClassName,
  onLoad,
  ...rest
}: EnhancedImageProps) => {
  const ref = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const isLocalImage = image.isLocal;

  const handleLoad = useCallback(
    (e: SyntheticEvent<HTMLImageElement, Event>) => {
      setIsLoaded(true);
      if (onLoad) onLoad(e);
    },
    [onLoad],
  );

  const handleClick = useCallback(() => {
    if (!src) return;

    Modal.open({
      openModalType: MODAL_TYPES.IMAGE_MODAL,
      classNames: {
        container: 'py-5 px-10 items-start justify-start',
        overlay: 'opacity-80',
      },
      childrenProps: image,
    });
  }, [image]);

  const handleAddToCollection = useCallback(
    (e: MouseEvent) => {
      e.stopPropagation();
      Modal.open({
        openModalType: MODAL_TYPES.ADD_TO_COLLECTION,
        childrenProps: { image },
      });
    },
    [image],
  );

  return (
    <button
      disabled={!isLoaded || isLocalImage}
      className={combineClassnames(
        'group relative h-40 w-40 overflow-hidden rounded-lg',
        buttonClassName ?? '',
        loadingButtonClassName?.(!isLoaded) ??
          (!isLoaded ? 'image-shimmer' : ''),
      )}
      onClick={handleClick}
    >
      <MemoisedImage
        {...rest}
        src={src}
        className={combineClassnames(
          'h-full w-full object-cover transition-opacity duration-300 ease-in-out',
          isLoaded ? 'opacity-100' : 'opacity-0',
        )}
        ref={ref}
        onLoad={handleLoad}
      />
      <div
        className={combineClassnames(
          'absolute right-0 bottom-0 m-1.5 cursor-pointer rounded-lg bg-white/40 p-1 opacity-0 transition-all duration-200 group-hover:opacity-100 hover:bg-white/50',
          isLoaded && !isLocalImage ? 'flex' : 'hidden',
        )}
        onClick={handleAddToCollection}
      >
        <MdOutlineAddToPhotos className='h-5 w-5 text-white' />
      </div>
    </button>
  );
};

export default memo(EnhancedImage);
