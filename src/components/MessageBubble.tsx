import { LABELS } from '@constants/labels';
import type { Message } from '@ts/Chat';
import { classNames } from '@utils';
import FashionLoader from './FashionLoader';
import { useEffect, useRef } from 'react';

const { APP_NAME, YOU, ANALYZING } = LABELS;

interface MessageBubbleProps extends Message {
  shouldScroll: boolean;
}

export const LoadingMessage = () => (
  <div
    className={classNames(
      `animate-[fadeIn_0.3s]`,
      'border-surface-hover rounded-xl border bg-white p-6',
    )}
  >
    <p className='text-brand mb-3 text-sm font-semibold tracking-wider uppercase'>
      {APP_NAME}
    </p>
    <div className='text-ink flex items-center gap-2 leading-relaxed whitespace-pre-wrap'>
      <FashionLoader className='inline-block' />
      <span>{ANALYZING}</span>
    </div>
  </div>
);

const MessageBubble = ({
  role,
  text,
  content,
  images,
  shouldScroll,
}: MessageBubbleProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const isAssistant = role === 'assistant';

  const showImages = images && images.length > 0;

  const messageContent = content || text;

  useEffect(() => {
    if (!isAssistant && shouldScroll) {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [shouldScroll, isAssistant]);

  return (
    <div
      ref={ref}
      className={classNames(
        `animate-[fadeIn_0.3s] py-6`,
        isAssistant
          ? 'border-surface-hover mb-3 rounded-xl border bg-white p-6'
          : 'px-6',
      )}
    >
      {/* Role Label */}
      <p className='text-brand mb-3 text-sm font-semibold tracking-wider uppercase'>
        {isAssistant ? APP_NAME : YOU}
      </p>

      {/* Image Grid (if images exist) */}
      {showImages && (
        <div className='mb-4 flex flex-wrap gap-3'>
          {images.map((img, i) => (
            <div
              key={i}
              className='border-surface-hover h-48 w-48 overflow-hidden rounded-lg border'
            >
              <img
                src={img}
                alt='attached content'
                className='h-full w-full object-cover'
              />
            </div>
          ))}
        </div>
      )}

      {/* Text Content */}
      <p className='text-ink leading-relaxed whitespace-pre-wrap'>
        {messageContent}
      </p>
    </div>
  );
};

export default MessageBubble;
