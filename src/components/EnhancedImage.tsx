import React, {
  memo,
  useRef,
  useState,
  type DetailedHTMLProps,
  type ImgHTMLAttributes,
} from 'react';

import { combineClassnames } from '@utils';

export interface EnhancedImageProps extends DetailedHTMLProps<
  ImgHTMLAttributes<HTMLImageElement>,
  HTMLImageElement
> {
  aspectRatio?: number;
  dark?: boolean;
}

const EnhancedImage = ({
  src,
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

  return (
    <div
      className={combineClassnames(
        className ?? '',
        'relative overflow-hidden',
        !isLoaded ? (dark ? 'image-shimmer-dark' : 'image-shimmer') : '',
      )}
      style={{ ...style, aspectRatio }}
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
    </div>
  );
};

export default memo(EnhancedImage);
