import { useParams } from 'react-router-dom';

import EnhancedImage from '@components/EnhancedImage';
import useCollection from '@network/hooks/useCollection';
import useCollectionImages from '@network/hooks/useCollectionImages';

import CollectionDetailsHeader from './CollectionDetailsHeader';

const CollectionDetail = () => {
  const { collectionId } = useParams();

  const { data: collection, isLoading } = useCollection(collectionId!);
  const { images } = useCollectionImages(collectionId!);

  return (
    <div className='bg-canvas scrollbar-hidden relative flex h-full w-full flex-col overflow-y-auto'>
      <CollectionDetailsHeader
        isLoading={isLoading}
        collection={collection}
      />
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
