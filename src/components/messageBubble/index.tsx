import { memo, useEffect, useRef } from 'react';

import type { ChatImage, Message } from '@ts/Chat';
import { combineClassnames } from '@utils';

import MessageImages from './MessageImages';
import MessageContent from './MessageContent';
import MessageHeader from './MessageHeader';
import ShimmerBubble from './ShimmerBubble';

const MessageBubble = ({
  messageId,
  role,
  text,
  images,
  createdAt,
  isOptimistic,
  error,
}: Message) => {
  const ref = useRef<HTMLDivElement>(null);

  const isAssistant = role === 'assistant';

  const showImages = images && images.length > 0;

  useEffect(() => {
    if (isOptimistic) {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [isOptimistic]);

  if (error) {
    return (
      <div
        className={
          'w-fit max-w-[90%] rounded-xl border border-red-500 bg-red-50 p-4'
        }
      >
        <div className='text-xs font-bold text-red-600'>Failed to send.</div>
      </div>
    );
  }

  if (!messageId)
    return (
      <ShimmerBubble
        key={createdAt}
        messageLineClassNames={['w-[95%]']}
      />
    );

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
        createdAt={createdAt}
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
          <MessageImages images={images as ChatImage[]} />
        )}
      </div>
      {showImages && !isAssistant && (
        <MessageImages
          images={images as ChatImage[]}
          dark
        />
      )}
    </div>
  );
};

export default memo(MessageBubble);
