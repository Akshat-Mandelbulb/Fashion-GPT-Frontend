import { memo, useEffect, useRef } from 'react';
import { MdRefresh } from 'react-icons/md';

import useConversationChat from '@network/hooks/useConversationChat';
import { useAppDispatch } from '@store';
import {
  setNewMessageLoading,
  setRemoveLastMessage,
} from '@store/reducers/messages';
import type { ChatImage, ErrorMessage, Message } from '@ts/Chat';
import { combineClassnames } from '@utils';

import MessageContent from './MessageContent';
import MessageHeader from './MessageHeader';
import MessageImages from './MessageImages';
import ShimmerBubble from './ShimmerBubble';

const MessageBubble = (props: Message | ErrorMessage) => {
  const { role, createdAt } = props;
  const dispatch = useAppDispatch();
  const { mutate: conversationChatMutation } = useConversationChat();

  const ref = useRef<HTMLDivElement>(null);

  const isAssistant = role === 'assistant';

  const images = (props as Message).images;
  const showImages = images && images.length > 0;

  const isError = 'isNetworkError' in props || (props as Message).error;
  const retryPayload = (props as ErrorMessage).retryPayload;

  useEffect(() => {
    if ((props as Message).isOptimistic) {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [(props as Message).isOptimistic]);

  const handleRetry = () => {
    if (retryPayload) {
      dispatch(setRemoveLastMessage());
      dispatch(setNewMessageLoading(true));
      conversationChatMutation(retryPayload);
    }
  };

  if (isError) {
    const messageText = (props as ErrorMessage).message || 'Failed to send.';
    return (
      <div
        className={
          'flex w-fit max-w-[90%] flex-col gap-2 rounded-xl border border-red-200 bg-red-50 p-4'
        }
      >
        <div className='flex items-center gap-2 text-sm font-medium text-red-600'>
          <span>{messageText}</span>
        </div>
        {retryPayload && (
          <button
            onClick={handleRetry}
            className='flex w-fit items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100'
          >
            <MdRefresh className='text-base' />
            Retry
          </button>
        )}
      </div>
    );
  }

  const messageId = (props as Message).messageId;
  const text = (props as Message).text;

  if (!messageId) return <ShimmerBubble key={createdAt} />;

  return (
    <div
      key={messageId}
      ref={ref}
      id={messageId}
      className={combineClassnames(
        `flex animate-[fadeIn_0.3s] flex-col gap-3`,
        isAssistant ? 'items-start pb-4' : 'items-end',
      )}
    >
      <MessageHeader
        createdAt={createdAt || Date.now()}
        isAssistant={isAssistant}
      />
      <div className={'bg-surface-hover/50 max-w-[90%] rounded-xl p-4'}>
        <div
          className={
            'prose prose-slate text-ink max-w-none list-disc leading-relaxed'
          }
        >
          <MessageContent text={text} />
        </div>
        {showImages && isAssistant && (
          <MessageImages
            images={images as ChatImage[]}
            className='items-start justify-start'
          />
        )}
      </div>
      {showImages && !isAssistant && (
        <div className='flex max-w-[90%] items-end'>
          <MessageImages images={images as ChatImage[]} />
        </div>
      )}
    </div>
  );
};

export default memo(MessageBubble);
