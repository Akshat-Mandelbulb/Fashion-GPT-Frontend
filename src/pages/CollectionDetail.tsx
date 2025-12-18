import { useParams } from 'react-router-dom';
import { BsImage } from 'react-icons/bs';

import EnhancedImage from '@components/EnhancedImage';
import useCollection from '@network/hooks/useCollection';
import useCollectionImages from '@network/hooks/useCollectionImages';
import useSasImage from '@network/hooks/useSasImage';
import { combineClassnames } from '@utils';

interface CollectionCoverImage {
  loading: boolean;
  coverImageId?: string;
  buttonClassName?: (loading?: boolean) => string;
  className?: string;
}

const CollectionCoverImage = ({
  loading,
  coverImageId,
  buttonClassName,
  className,
}: CollectionCoverImage) => {
  const { image } = useSasImage(coverImageId ?? '');

  if (!image) {
    return (
      <div
        className={combineClassnames(
          'flex h-full w-full items-center justify-center bg-linear-to-r from-gray-100 to-gray-200',
          buttonClassName?.(loading),
        )}
      >
        <BsImage className='text-6xl text-gray-300' />
      </div>
    );
  }

  return (
    <EnhancedImage
      image={image}
      src={image.originalUrl}
      loadingButtonClassName={buttonClassName}
      buttonClassName='h-full w-full'
      className={combineClassnames(
        'h-full w-full object-cover brightness-50',
        className,
      )}
    />
  );
};

const CollectionDetail = () => {
  const { collectionId } = useParams();

  const { data: collection, isLoading } = useCollection(collectionId!);
  const {
    coverImageId,
    name: collectionName,
    description: collectionDescription,
    imageCount: collectionImageCount,
  } = collection || {};
  const { images } = useCollectionImages(collectionId!);

  return (
    <div className='bg-canvas flex h-full w-full flex-col overflow-y-auto'>
      <header className='relative flex h-72 w-full flex-row items-end justify-start gap-5 p-12 pr-40 shadow-xs'>
        <div className='absolute inset-0 z-0 blur-xs'>
          <CollectionCoverImage
            loading={isLoading}
            coverImageId={coverImageId}
            buttonClassName={(loading) => (loading ? 'bg-ink' : '')}
          />
          <div className='absolute inset-0 z-0 bg-black/60' />
        </div>
        <div className='relative h-48 w-48 overflow-hidden rounded-lg border border-gray-200'>
          <CollectionCoverImage
            loading={isLoading}
            coverImageId={coverImageId}
          />
        </div>
        <div className='relative flex h-full min-w-0 flex-1 flex-col items-start justify-end'>
          <p className='text-gray-300'>{collectionImageCount} images</p>
          <h2 className='text-4xl font-bold text-white'>{collectionName}</h2>
          <p className='w-full wrap-break-word text-gray-300'>
            {collectionDescription}
          </p>
        </div>
      </header>
      <main className='grid w-full grid-cols-[repeat(auto-fill,minmax(160px,1fr))] place-items-center content-start gap-5 p-8'>
        {images.map((image) => {
          return (
            <EnhancedImage
              image={image}
              src={image.originalUrl}
              className='m-1 h-full w-full rounded-lg'
            />
          );
        })}
      </main>
    </div>
  );
};

export default CollectionDetail;
