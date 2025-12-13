import { combineClassnames } from '@utils';
import type { DetailedHTMLProps, HTMLAttributes } from 'react';

interface FashionLoaderProps extends DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> {
  icon?: string;
  className?: string;
}

const FashionLoader = ({
  icon = '✨',
  className = '',
  ...props
}: FashionLoaderProps) => {
  return (
    <div
      {...props}
      style={{ height: 100 }}
      className={combineClassnames('fashion-loader', className)}
    >
      {icon}
    </div>
  );
};

export default FashionLoader;
