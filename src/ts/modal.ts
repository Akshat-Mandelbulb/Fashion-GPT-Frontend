import type { ChatImage } from './Chat';

export interface AddToCollectionModalProps {
  image: ChatImage;
}

export interface MoodboardModalProps {
  referenceId: string;
  referenceType: 'CONVERSATION' | 'COLLECTION';
}

export interface ModalPropsMap {
  CREATE_COLLECTION: undefined;
  IMAGE_MODAL: ChatImage;
  ADD_TO_COLLECTION: AddToCollectionModalProps;
  MOODBOARD_MODAL: MoodboardModalProps;
}
