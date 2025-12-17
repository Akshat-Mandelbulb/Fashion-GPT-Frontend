import type { ChatImage } from './Chat';

export interface ImageModalProps {
  filename: string;
  src: string;
  aspectRatio?: number;
}

export interface AddToCollectionModalProps {
  image: ChatImage;
}

export interface ModalPropsMap {
  CREATE_COLLECTION: undefined;
  IMAGE_MODAL: ImageModalProps;
  ADD_TO_COLLECTION: AddToCollectionModalProps;
}
