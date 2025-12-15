import { BsImage } from 'react-icons/bs';

const CollectionCardSkeleton = () => {
  return (
    <div
      className={
        'collection-shimmer pointer-events-none relative flex h-64 w-64 cursor-pointer items-center justify-center overflow-hidden rounded-xl'
      }
    >
      <BsImage
        size={100}
        className='-rotate-6 text-gray-200'
      />
    </div>
  );
};

export default CollectionCardSkeleton;
