import { classNames } from '@utils';
import React, {
  memo,
  useEffect,
  useRef,
  useState,
  type DetailedHTMLProps,
  type ImgHTMLAttributes,
} from 'react';

interface EnhancedImageProps extends DetailedHTMLProps<
  ImgHTMLAttributes<HTMLImageElement>,
  HTMLImageElement
> {
  aspectRatio?: number;
  dark?: boolean;
}

const EnhancedImage = ({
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
  }, []);

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setIsLoaded(true);
    if (onLoad) onLoad(e);
  };

  if (!aspectRatio) {
    return (
      <img
        className={className}
        style={style}
        onLoad={handleLoad}
        ref={ref}
        {...rest}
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
