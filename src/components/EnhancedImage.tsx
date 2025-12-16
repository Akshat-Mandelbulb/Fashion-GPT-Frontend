import React, {
  memo,
  useRef,
  useState,
  type DetailedHTMLProps,
  type ImgHTMLAttributes,
  type MouseEvent,
} from 'react';

import { MODAL_TYPES } from '@constants/modals';
import { useAppDispatch } from '@store';
import { showContextMenu } from '@store/reducers/collections';
import type { ChatImage } from '@ts/Chat';
import { combineClassnames } from '@utils';

import Modal from './modal';
import { MdOutlineAddToPhotos } from 'react-icons/md';

export interface EnhancedImageProps extends DetailedHTMLProps<
  ImgHTMLAttributes<HTMLImageElement>,
  HTMLImageElement
> {
  image: ChatImage;
  aspectRatio?: number;
  dark?: boolean;
}

const EnhancedImage = ({
  src,
  image,
  aspectRatio,
  dark,
  className,
  onLoad,
  ...rest
}: EnhancedImageProps) => {
  const dispatch = useAppDispatch();

  const ref = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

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
      childrenProps: { filename: image.filename, src, aspectRatio },
    });
  };

  const handleAddToCollection = (e: MouseEvent) => {
    e.stopPropagation();
    dispatch(
      showContextMenu({ coordinates: { x: e.clientX, y: e.clientY }, image }),
    );
  };

  return (
    <button
      disabled={!isLoaded}
      className={combineClassnames(
        className ?? '',
        'group relative h-40 w-40 overflow-hidden',
        !isLoaded ? (dark ? 'image-shimmer-dark' : 'image-shimmer') : '',
      )}
      onClick={handleClick}
    >
      <img
        {...rest}
        src={src}
        className={combineClassnames(
          'h-full w-full object-cover transition-opacity duration-300 ease-in-out',
          isLoaded ? 'opacity-100' : 'opacity-0',
        )}
        ref={ref}
        onLoad={handleLoad}
        loading='lazy'
      />
      <button
        className='absolute right-0 bottom-0 m-1.5 cursor-pointer rounded-lg bg-white/40 p-1 opacity-0 transition-all duration-200 group-hover:opacity-100 hover:bg-white/50'
        onClick={handleAddToCollection}
      >
        <MdOutlineAddToPhotos className='h-5 w-5 text-white' />
      </button>
    </button>
  );
};

export default memo(EnhancedImage);
