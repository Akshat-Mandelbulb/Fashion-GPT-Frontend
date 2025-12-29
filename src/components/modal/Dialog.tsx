import { IoMdClose } from 'react-icons/io';

import { MODAL_TYPES } from '@constants/modals';
import type { DialogProps } from '@ts/modal';
import { combineClassnames } from '@utils';

import Modal from '.';

const Dialog = ({
  title,
  label,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
  classNames,
}: DialogProps) => {
  return (
    <div
      className={combineClassnames(
        'border-line bg-surface flex w-[480px] flex-col items-start justify-start overflow-hidden rounded-xl border shadow-xl',
        classNames?.container,
      )}
    >
      <header
        className={combineClassnames(
          'flex w-full flex-row items-center justify-between p-5 pb-4',
          classNames?.header,
        )}
      >
        <h3
          className={combineClassnames(
            'text-ink w-full text-xl font-bold tracking-tight',
            classNames?.title,
          )}
        >
          {title}
        </h3>
        <IoMdClose
          className='cursor-pointer text-lg text-black/50'
          role='button'
          onClick={onCancel}
        />
      </header>

      <div
        className={combineClassnames(
          'flex w-full flex-col items-start justify-start gap-6 px-5 pb-6',
          classNames?.content,
        )}
      >
        <p
          className={combineClassnames(
            'text-base leading-relaxed font-medium text-black/70',
            classNames?.label,
          )}
        >
          {label}
        </p>

        <div
          className={combineClassnames(
            'flex w-full flex-row justify-end gap-3',
            classNames?.buttonContainer,
          )}
        >
          <button
            onClick={onCancel}
            className={combineClassnames(
              'text-ink/70 hover:text-ink cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 hover:bg-black/10',
              classNames?.cancel,
            )}
          >
            {cancelLabel}
          </button>

          <button
            onClick={onConfirm}
            className={combineClassnames(
              'bg-brand hover:bg-brand-dark cursor-pointer rounded-lg px-5 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-px hover:shadow-md',
              classNames?.confirm,
            )}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

Dialog.open = (props: DialogProps) => {
  Modal.open({
    openModalType: MODAL_TYPES.DIALOG,
    childrenProps: props,
  });
};

Dialog.close = () => {
  Modal.close();
};

export default Dialog;
