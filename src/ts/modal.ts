import type { ChatImage } from './Chat';

export interface AddToCollectionModalProps {
  image: ChatImage;
}

export interface ModalPropsMap {
  CREATE_COLLECTION: undefined;
  IMAGE_MODAL: ChatImage;
  ADD_TO_COLLECTION: AddToCollectionModalProps;
}
