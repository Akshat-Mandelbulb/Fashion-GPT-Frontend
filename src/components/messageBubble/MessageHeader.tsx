import { memo } from 'react';
import { FaUserTie } from 'react-icons/fa6';

import { LABELS } from '@constants/labels';
import { classNames, convertEpochToHHMM } from '@utils';

const { APP_NAME, YOU } = LABELS;

interface MessageHeaderProps {
  isAssistant: boolean;
  createdAt: number;
}

const MessageHeader = ({ createdAt, isAssistant }: MessageHeaderProps) => {
  return (
    <div
      className={classNames(
        'transfrom flex translate-y-6 items-center gap-2',
        isAssistant
          ? 'translate-x-1 flex-row'
          : '-translate-x-1 flex-row-reverse',
      )}
    >
      <div
        className={classNames(
          'flex max-h-fit min-h-12 min-w-12 items-center justify-center rounded-full p-2',
          isAssistant
            ? 'bg-surface-hover/75 text-brand text-2xl'
            : 'bg-brand-dark text-surface text-lg',
        )}
      >
        {isAssistant ? 'F' : <FaUserTie />}
      </div>
      <div
        className={classNames(
          'flex flex-col',
          isAssistant ? 'items-start' : 'items-end',
        )}
      >
        <p
          className={classNames(
            'text-brand text-sm font-semibold tracking-wider uppercase',
          )}
        >
          {isAssistant ? APP_NAME : YOU}
        </p>
        <p
          className={
            'text-[10px] font-medium tracking-wider text-gray-500 uppercase'
          }
        >
          {convertEpochToHHMM(createdAt)}
        </p>
      </div>
    </div>
  );
};

export default memo(MessageHeader);
