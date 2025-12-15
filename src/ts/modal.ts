export interface ImageModalProps {
  filename: string;
  src: string;
  aspectRatio?: number;
}

export interface ModalPropsMap {
  CREATE_COLLECTION: undefined;
  IMAGE_MODAL: ImageModalProps;
}
