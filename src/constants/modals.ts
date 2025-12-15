import CreateCollectionModal from '@components/modal/CreateCollectionModal';
import type { ModalPropsMap } from '@ts/modal';

export const MODAL_TYPES = {
  CREATE_COLLECTION: 'CREATE_COLLECTION',
} as const;

export type ModalType = (typeof MODAL_TYPES)[keyof typeof MODAL_TYPES];

export const MODAL_COMPONENTS: {
  [key in keyof typeof MODAL_TYPES]: React.FC<ModalPropsMap[key]>;
} = {
  CREATE_COLLECTION: CreateCollectionModal,
} as const;
