import React, {
  memo,
  useEffect,
  useRef,
  useState,
  type DetailedHTMLProps,
  type ImgHTMLAttributes,
} from 'react';

import useSasImage from '@network/hooks/useSasImage';
import { classNames } from '@utils';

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

  useEffect(() => {
    if (ref.current && ref.current.complete) {
      requestAnimationFrame(() => {
        setIsLoaded(true);
      });
    }
  }, [src]);

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setIsLoaded(true);
    if (onLoad) onLoad(e);
  };

  if (!aspectRatio) {
    return (
      <img
        {...rest}
        src={src}
        className={className}
        style={style}
        onLoad={handleLoad}
        ref={ref}
      />
    );
  }

  return (
    <div
      className={classNames(
        className ?? '',
        'relative overflow-hidden',
        !isLoaded ? (dark ? 'image-shimmer-dark' : 'image-shimmer') : '',
      )}
      style={{ ...style, aspectRatio }}
    >
      <img
        {...rest}
        src={src}
        className={classNames(
          'h-full w-full object-cover transition-opacity duration-300 ease-in-out',
          isLoaded ? 'opacity-100' : 'opacity-0',
        )}
        ref={ref}
        onLoad={handleLoad}
      />
    </div>
  );
};

export default memo(EnhancedImage);
