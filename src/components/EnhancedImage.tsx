import React, {
  memo,
  useRef,
  useState,
  type DetailedHTMLProps,
  type ImgHTMLAttributes,
} from 'react';

import { MODAL_TYPES } from '@constants/modals';
import { combineClassnames } from '@utils';
import Modal from './modal';

export interface EnhancedImageProps extends DetailedHTMLProps<
  ImgHTMLAttributes<HTMLImageElement>,
  HTMLImageElement
> {
  filename: string;
  aspectRatio?: number;
  dark?: boolean;
}

const EnhancedImage = ({
  src,
  filename,
  aspectRatio,
  dark,
  className,
  style,
  onLoad,
  ...rest
}: EnhancedImageProps) => {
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
      childrenProps: { filename, src, aspectRatio },
    });
  };

  return (
    <button
      disabled={!isLoaded}
      className={combineClassnames(
        className ?? '',
        'relative h-40 w-40 overflow-hidden',
        !isLoaded ? (dark ? 'image-shimmer-dark' : 'image-shimmer') : '',
      )}
      style={style}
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
    </button>
  );
};

export default memo(EnhancedImage);
