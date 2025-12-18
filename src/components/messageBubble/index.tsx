import { memo, useEffect, useRef } from 'react';

import type { Message } from '@ts/Chat';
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
}: Message) => {
  const ref = useRef<HTMLDivElement>(null);

  const isAssistant = role === 'assistant';

  const showImages = images && images.length > 0;

  useEffect(() => {
    if (isOptimistic) {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [isOptimistic]);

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
      <div
        className={combineClassnames(
          'max-w-[90%] rounded-xl p-4',
          'bg-surface-hover/50',
        )}
      >
        <div
          className={combineClassnames(
            'prose prose-slate max-w-none list-disc leading-relaxed',
            'text-ink',
          )}
        >
          <MessageContent text={text} />
        </div>
        {showImages && isAssistant && <MessageImages images={images} />}
      </div>
      {showImages && !isAssistant && (
        <MessageImages
          images={images}
          dark
        />
      )}
    </div>
  );
};

export default memo(MessageBubble);
