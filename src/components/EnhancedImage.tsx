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

interface EnhancedImageProps extends DetailedHTMLProps<
  ImgHTMLAttributes<HTMLImageElement>,
  HTMLImageElement
> {
  imageId: string;
  aspectRatio?: number;
  dark?: boolean;
}

const EnhancedImage = ({
  imageId,
  aspectRatio,
  dark,
  className,
  style,
  onLoad,
  ...rest
}: EnhancedImageProps) => {
  const ref = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const { imageUrl } = useSasImage(imageId);

  useEffect(() => {
    if (ref.current && ref.current.complete) {
      requestAnimationFrame(() => {
        setIsLoaded(true);
      });
    }
  }, []);

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setIsLoaded(true);
    if (onLoad) onLoad(e);
  };

  if (!aspectRatio) {
    return (
      <img
        {...rest}
        src={imageUrl}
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
        src={imageUrl}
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
