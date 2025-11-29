import { LABELS } from '@constants/labels';
import { classNames } from '@utils';
import { memo } from 'react';

const { MESSAGES, IMAGES } = LABELS;

interface ChatHistoryCardProps {
  title: string;
  numberOfMessages?: number;
  numberOfImages?: number;
  active?: boolean;
  style?: React.CSSProperties;
}

const ChatHistoryCard = ({
  style,
  title,
  active,
  numberOfMessages,
  numberOfImages,
}: ChatHistoryCardProps) => {
  return (
    <div
      className={classNames(
        'hover:bg-surface-hover relative mb-1 cursor-pointer rounded-md p-3 transition-colors duration-200',
        active ? 'bg-brand' : 'bg-transparent',
      )}
      style={style}
    >
      <p
        className={classNames(
          'mb-1 truncate text-sm text-ellipsis',
          active ? 'text-white' : 'text-ink',
        )}
      >
        {title}
      </p>
      <div
        className={classNames(
          'flex gap-2 text-xs lowercase',
          active ? 'text-white' : 'text-ink-muted',
        )}
      >
        <span>
          {numberOfMessages} {MESSAGES}
        </span>
        <span>
          {numberOfImages} {IMAGES}
        </span>
      </div>
    </div>
  );
};

export default memo(ChatHistoryCard);
