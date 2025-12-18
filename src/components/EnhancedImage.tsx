import React, {
  memo,
  useRef,
  useState,
  type DetailedHTMLProps,
  type ImgHTMLAttributes,
  type MouseEvent,
} from 'react';
import { MdOutlineAddToPhotos } from 'react-icons/md';

import { MODAL_TYPES } from '@constants/modals';
import type { ChatImage } from '@ts/Chat';
import { combineClassnames } from '@utils';

import Modal from './modal';
import MemoisedImage from './MemoisedImage';

export interface EnhancedImageProps extends DetailedHTMLProps<
  ImgHTMLAttributes<HTMLImageElement>,
  HTMLImageElement
> {
  image: ChatImage;
  buttonClassName?: string;
  loadingButtonClassName?: (loading?: boolean) => string;
  aspectRatio?: number;
  dark?: boolean;
}

const EnhancedImage = ({
  src,
  image,
  aspectRatio,
  dark,
  buttonClassName,
  loadingButtonClassName,
  onLoad,
  ...rest
}: EnhancedImageProps) => {
  const ref = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const isLocalImage = image.isLocal;

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setIsLoaded(true);
    if (onLoad) onLoad(e);
  };

  const handleClick = () => {
    if (!src) return;

    Modal.open({
      openModalType: MODAL_TYPES.IMAGE_MODAL,
      classNames: {
        container: 'py-5 px-10 items-start justify-start',
        overlay: 'opacity-80',
      },
      childrenProps: { image },
    });
  };

  const handleAddToCollection = (e: MouseEvent) => {
    e.stopPropagation();
    Modal.open({
      openModalType: MODAL_TYPES.ADD_TO_COLLECTION,
      childrenProps: { image },
    });
  };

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
