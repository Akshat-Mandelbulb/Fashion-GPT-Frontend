import AddToCollectionModal from '@components/modal/AddToCollectionModal';
import CreateCollectionModal from '@components/modal/CreateCollectionModal';
import Dialog from '@components/modal/Dialog';
import ImageModal from '@components/modal/ImageModal';
import MoodboardModal from '@components/Moodboard/MoodboardModal';
import type { ModalPropsMap } from '@ts/modal';

export const MODAL_TYPES = {
  CREATE_COLLECTION: 'CREATE_COLLECTION',
  ADD_TO_COLLECTION: 'ADD_TO_COLLECTION',
  IMAGE_MODAL: 'IMAGE_MODAL',
  MOODBOARD_MODAL: 'MOODBOARD_MODAL',
  DIALOG: 'DIALOG',
} as const;

export type ModalType = (typeof MODAL_TYPES)[keyof typeof MODAL_TYPES];

export const MODAL_COMPONENTS: {
  [key in keyof typeof MODAL_TYPES]: React.FC<ModalPropsMap[key]>;
} = {
  CREATE_COLLECTION: CreateCollectionModal,
  ADD_TO_COLLECTION: AddToCollectionModal,
  IMAGE_MODAL: ImageModal,
  MOODBOARD_MODAL: MoodboardModal,
  DIALOG: Dialog,
} as const;
