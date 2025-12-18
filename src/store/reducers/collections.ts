import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { ChatImage, Collection } from '@ts/Chat';

interface CollectionState {
  newCollections: Collection[];
  newCollectionLoading?: boolean;
  currentCollectionId?: string;
  contextMenu: {
    visible: boolean;
    coordinates: { x: number; y: number };
    image?: ChatImage;
  };
}

const initialState: CollectionState = {
  newCollections: [],
  contextMenu: {
    visible: false,
    coordinates: { x: 0, y: 0 },
  },
};

const collectionSlice = createSlice({
  name: 'collection',
  initialState,
  reducers: {
    setCurrentCollectionId: (
      state,
      { payload }: PayloadAction<string | undefined>,
    ) => {
      if (state.currentCollectionId && state.currentCollectionId !== payload) {
        // state.newImages = [];
      }
      state.currentCollectionId = payload;
    },
    setNewCollectionLoading: (state, { payload }: PayloadAction<boolean>) => {
      state.newCollectionLoading = payload;
    },
    setAddNewCollection: (state, { payload }: PayloadAction<Collection>) => {
      state.newCollections = [payload, ...state.newCollections];
    },
    resetNewCollections: (state) => {
      state.newCollections = [];
    },
    showContextMenu: (
      state,
      {
        payload,
      }: PayloadAction<{
        coordinates: { x: number; y: number };
        image: ChatImage;
        isEmptySpace?: boolean;
      }>,
    ) => {
      state.contextMenu = { ...payload, visible: true };
    },
    hideContextMenu: (state) => {
      state.contextMenu = initialState.contextMenu;
    },
  },
});

export const {
  setCurrentCollectionId,
  setAddNewCollection,
  setNewCollectionLoading,
  resetNewCollections,
  showContextMenu,
  hideContextMenu,
} = collectionSlice.actions;

export const collectionState = (state: { collections: CollectionState }) =>
  state.collections;

export default collectionSlice.reducer;
