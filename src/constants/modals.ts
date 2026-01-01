import AddToCollectionModal from '@components/modal/AddToCollectionModal';
import CreateCollectionModal from '@components/modal/CreateCollectionModal';
import DeleteCollectionModal from '@components/modal/DeleteCollectionModal';
import DeleteConversationModal from '@components/modal/DeleteConversationModal';
import ImageModal from '@components/modal/ImageModal';
import MoodboardModal from '@components/modal/moodboard';
import OptionMenuModal from '@components/modal/OptionMenuModal';
import type { ModalPropsMap } from '@ts/modal';

export const MODAL_TYPES = {
  CREATE_COLLECTION: 'CREATE_COLLECTION',
  ADD_TO_COLLECTION: 'ADD_TO_COLLECTION',
  IMAGE_MODAL: 'IMAGE_MODAL',
  MOODBOARD_MODAL: 'MOODBOARD_MODAL',
  DELETE_CONVERSATION: 'DELETE_CONVERSATION',
  DELETE_COLLECTION: 'DELETE_COLLECTION',
  OPTION_MENU: 'OPTION_MENU',
} as const;

export type ModalType = (typeof MODAL_TYPES)[keyof typeof MODAL_TYPES];

export const MODAL_COMPONENTS: {
  [key in keyof typeof MODAL_TYPES]: React.FC<ModalPropsMap[key]>;
} = {
  CREATE_COLLECTION: CreateCollectionModal,
  ADD_TO_COLLECTION: AddToCollectionModal,
  IMAGE_MODAL: ImageModal,
  MOODBOARD_MODAL: MoodboardModal,
  DELETE_CONVERSATION: DeleteConversationModal,
  DELETE_COLLECTION: DeleteCollectionModal,
  OPTION_MENU: OptionMenuModal,
} as const;
