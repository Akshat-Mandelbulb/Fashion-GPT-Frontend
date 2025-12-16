import { Activity, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import useCollectionList from '@network/hooks/useCollectionList';
import { useAppDispatch, useAppSelector } from '@store';
import { collectionState, hideContextMenu } from '@store/reducers/collections';
import { ContextMenuPositionEnum } from '@ts/component';

import CollectionTile from './CollectionTile';
import Modal from './modal';
import { MODAL_TYPES } from '@constants/modals';

const contextMenuRoot = document.querySelector('#context-menu') as Element;

const AddToCollectionContextMenu = () => {
  const dispatch = useAppDispatch();
  const { contextMenu } = useAppSelector(collectionState);
  const { visible, coordinates, image } = contextMenu;

  const { collections } = useCollectionList(false);

  const [position, setPosition] = useState<ContextMenuPositionEnum>(
    ContextMenuPositionEnum.TOP_LEFT,
  );
  const [maxHeight, setMaxHeight] = useState<number>();

  const ref = useRef<HTMLDivElement>(null);

  const [translateX, translateY] = useMemo(() => {
    switch (position) {
      case ContextMenuPositionEnum.TOP_LEFT:
        return [0, 0];
      case ContextMenuPositionEnum.TOP_RIGHT:
        return ['-100%', 0];
      case ContextMenuPositionEnum.BOTTOM_LEFT:
        return [0, '-100%'];
      case ContextMenuPositionEnum.BOTTOM_RIGHT:
        return ['-100%', '-100%'];
    }
  }, [position]);

  const handleClose = () => {
    dispatch(hideContextMenu());
    setPosition(ContextMenuPositionEnum.TOP_LEFT);
  };

  const handleClickOutside = (e: MouseEvent) => {
    if (ref.current && !ref.current.contains(e.target as Node)) handleClose();
  };

  useEffect(() => {
    if (visible) {
      document.addEventListener('click', handleClickOutside);
    } else {
      document.removeEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [visible]);

  useEffect(() => {
    if (!visible || !ref.current) return;

    const { x, y } = coordinates;
    const { offsetWidth, offsetHeight } = ref.current;
    const { innerWidth, innerHeight } = window;

    const spaceBelow = innerHeight - y;
    const spaceAbove = y;
    const spaceRight = innerWidth - x;
    const spaceLeft = x;

    const useBottom = offsetHeight > spaceBelow && spaceAbove > spaceBelow;
    const useRight = offsetWidth > spaceRight && spaceLeft > spaceRight;

    if (useBottom && useRight) {
      setPosition(ContextMenuPositionEnum.BOTTOM_RIGHT);
    } else if (useBottom) {
      setPosition(ContextMenuPositionEnum.BOTTOM_LEFT);
    } else if (useRight) {
      setPosition(ContextMenuPositionEnum.TOP_RIGHT);
    } else {
      setPosition(ContextMenuPositionEnum.TOP_LEFT);
    }

    const PADDING = 10;
    const calculatedMaxHeight = useBottom
      ? spaceAbove - PADDING
      : spaceBelow - PADDING;
    setMaxHeight(calculatedMaxHeight);
  }, [coordinates, visible]);

  return createPortal(
    <Activity mode={visible ? 'visible' : 'hidden'}>
      <div
        ref={ref}
        className={
          'pointer-events-auto absolute min-w-48 overflow-hidden rounded-lg bg-white'
        }
        style={{
          top: coordinates.y,
          left: coordinates.x,
          transform: `translateX(${translateX}) translateY(${translateY})`,
          maxHeight,
        }}
      >
        <div className='px-2 py-1.5'>
          <p className='text-brand py-1 pl-1'>Add To Collection</p>
          <div className='flex max-h-60 flex-col'>
            {collections.map((collection) => (
              <CollectionTile
                key={collection.collectionId}
                {...collection}
                numberOfImages={collection.images.length}
              />
            ))}
          </div>
        </div>
        <button
          className='border-t-line text-brand hover:bg-brand hover:text-ink flex w-full cursor-pointer items-center justify-center border-t py-2.5 transition-colors duration-200'
          onClick={() => {
            dispatch(hideContextMenu());
            Modal.open({ openModalType: MODAL_TYPES.CREATE_COLLECTION });
          }}
        >
          Create New Collection
        </button>
      </div>
    </Activity>,
    contextMenuRoot,
  );
};

export default AddToCollectionContextMenu;
