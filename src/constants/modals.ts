import type { ModalPropsMap } from '@ts/modal';

export const MODAL_TYPES = {} as const;

export type ModalType = (typeof MODAL_TYPES)[keyof typeof MODAL_TYPES];

export const MODAL_COMPONENTS: {
  [key in keyof typeof MODAL_TYPES]: React.FC<ModalPropsMap[key]>;
} = {} as const;
