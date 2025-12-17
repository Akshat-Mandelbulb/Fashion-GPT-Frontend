import { Activity, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';

import { MODAL_COMPONENTS, type ModalType } from '@constants/modals';
import store, { useAppSelector } from '@store';
import {
  closeModal,
  modalManager,
  openModal,
  type ModalPropsType,
} from '@store/reducers/modals';
import type { ModalPropsMap } from '@ts/modal';
import { combineClassnames } from '@utils';

const modalRoot = document.querySelector('#modal-root') as Element;

const Modal = () => {
  const { isOpen, modalProps } = useAppSelector(modalManager);
  const {
    openModalType,
    childrenProps,
    classNames,
    closeOnOutsideClick = true,
    onClose,
  } = modalProps || {};

  const handleClose = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.target === e.currentTarget && closeOnOutsideClick) {
      onClose?.();
      Modal.close();
    }
  };

  const Component = openModalType
    ? (MODAL_COMPONENTS[openModalType] as any)
    : null;

  return createPortal(
    <Activity mode={isOpen ? 'visible' : 'hidden'}>
      <div
        className={combineClassnames(
          'animate-fade-in fixed inset-0 z-50 transition-opacity',
          classNames?.modal,
        )}
      >
        <div
          className={combineClassnames(
            'fixed inset-0 z-0 bg-black opacity-30 backdrop-blur-sm',
            classNames?.overlay,
          )}
          aria-hidden='true'
        />
        <div
          className={combineClassnames(
            'animate-slide-up relative z-1 flex h-full w-full items-center justify-center p-10',
            classNames?.container,
          )}
          onClick={handleClose}
        >
          {Component && <Component {...(childrenProps as any)} />}
        </div>
      </div>
    </Activity>,
    modalRoot,
  );
};

Modal.close = () => {
  store.dispatch(closeModal());
};

Modal.open = <T extends ModalType>(
  payload: ModalPropsType<ModalPropsMap[T]>,
) => {
  Modal.close();
  return store.dispatch(openModal(payload));
};

export default Modal;
