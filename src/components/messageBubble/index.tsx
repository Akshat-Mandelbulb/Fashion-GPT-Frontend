import { memo, useEffect, useRef } from 'react';

import type { Message } from '@ts/Chat';
import { classNames } from '@utils';

import MessageImages from './MessageImages';
import MessageContent from './MessageContent';
import MessageHeader from './MessageHeader';
import ShimmerBubble from './ShimmerBubble';

const MessageBubble = ({
  id,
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

  if (!id) return <ShimmerBubble />;

  return (
    <div
      key={id}
      ref={ref}
      className={classNames(
        `flex animate-[fadeIn_0.3s] flex-col`,
        isAssistant ? 'items-start pb-4' : 'items-end',
      )}
    >
      <MessageHeader
        createdAt={createdAt}
        isAssistant={isAssistant}
      />
      <div
        className={classNames(
          'max-w-[90%] rounded-xl p-4',
          isAssistant
            ? 'bg-surface-hover/50 message-bubble-left'
            : 'bg-brand-dark/50 message-bubble-right',
        )}
      >
        <div
          className={classNames(
            'prose prose-slate max-w-none list-disc leading-relaxed',
            isAssistant ? 'text-ink' : 'text-black/80',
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
