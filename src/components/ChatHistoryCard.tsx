import { memo } from 'react';

import { LABELS } from '@constants/labels';
import useConversationMessages from '@network/hooks/useConversationsMessages';
import { useAppDispatch, useAppSelector } from '@store';
import {
  messageState,
  setCurrentConversationId,
} from '@store/reducers/messages';
import { classNames } from '@utils';

const { MESSAGES, IMAGES } = LABELS;

interface ChatHistoryCardProps {
  conversationId: string;
  title: string;
  numberOfMessages?: number;
  numberOfImages?: number;
  style?: React.CSSProperties;
}

const ChatHistoryCard = ({
  conversationId,
  style,
  title,
  numberOfMessages,
  numberOfImages,
}: ChatHistoryCardProps) => {
  const dispatch = useAppDispatch();
  const { currentConversationId } = useAppSelector(messageState);

  const isActive = currentConversationId === conversationId;

  const { mutate: fetch } = useConversationMessages();

  const handleClick = async () => {
    dispatch(setCurrentConversationId(conversationId));
    fetch(conversationId);
  };

  return (
    <button
      className={classNames(
        'hover:bg-surface-hover relative mb-1 flex w-full cursor-pointer flex-col items-start rounded-md p-3 transition-colors duration-200',
        isActive ? 'bg-brand pointer-events-none' : 'bg-transparent',
      )}
      style={style}
      onClick={handleClick}
    >
      <p
        className={classNames(
          'mb-1 truncate text-sm text-ellipsis',
          isActive ? 'text-white' : 'text-ink',
        )}
      >
        {title}
      </p>
      <div
        className={classNames(
          'flex gap-2 text-xs lowercase',
          isActive ? 'text-white' : 'text-ink-muted',
        )}
      >
        <span>
          {numberOfMessages} {MESSAGES}
        </span>
        <span>
          {numberOfImages} {IMAGES}
        </span>
      </div>
    </button>
  );
};

export default memo(ChatHistoryCard);
