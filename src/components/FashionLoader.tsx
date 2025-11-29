import { classNames } from '@utils';

interface FashionLoaderProps {
  icon?: string;
  className?: string;
}

const FashionLoader = ({ icon = '✨', className = '' }: FashionLoaderProps) => {
  return <div className={classNames('fashion-loader', className)}>{icon}</div>;
};

export default FashionLoader;
