import { memo } from 'react';

import { combineClassnames } from '@utils';
import { FaFolder, FaFolderOpen } from 'react-icons/fa6';
import { useAppSelector } from '@store';
import { collectionState } from '@store/reducers/collections';

interface CollectionTileProps {
  collectionId: string;
  name: string;
  numberOfImages: number;
  style?: React.CSSProperties;
}

const CollectionTile = ({ style, name, collectionId }: CollectionTileProps) => {
  const { currentCollectionId } = useAppSelector(collectionState);

  const isActive = currentCollectionId === collectionId;

  const FolderIcon = isActive ? FaFolderOpen : FaFolder;

  return (
    <button
      className={combineClassnames(
        'hover:bg-surface-hover relative mb-1 flex w-full cursor-pointer flex-row items-center justify-start gap-2 overflow-hidden rounded-md px-3 py-1.5 transition-colors duration-200',
        isActive ? 'bg-brand pointer-events-none' : 'bg-transparent',
      )}
      style={style}
    >
      <FolderIcon className={combineClassnames('h-5 w-5')} />
      <p
        className={combineClassnames(
          'w-full truncate text-left text-sm',
          isActive ? 'text-white' : 'text-ink',
        )}
      >
        {name}
      </p>
    </button>
  );
};

export default memo(CollectionTile);
