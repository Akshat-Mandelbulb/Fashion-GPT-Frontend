import { memo, useEffect, useRef } from 'react';
import Markdown from 'react-markdown';

import { LABELS } from '@constants/labels';
import type { ResponseChatImage } from '@ts/api';
import type { Message } from '@ts/Chat';
import { classNames, convertEpochToHHMM } from '@utils';

import FashionLoader from './FashionLoader';
import { FaUserTie } from 'react-icons/fa6';

const { APP_NAME, YOU, ANALYZING } = LABELS;

export const LoadingMessage = memo(() => (
  <div
    className={classNames(
      `animate-[fadeIn_0.3s]`,
      'border-surface-hover w-full rounded-xl border bg-white p-6',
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
));

const Images = memo(({ images }: { images: ResponseChatImage[] }) => {
  return (
    <div className='mt-2 flex flex-wrap gap-3'>
      {images?.map(({ url }) => (
        <div
          key={url}
          className='border-surface-hover h-48 w-48 overflow-hidden rounded-lg border'
        >
          <img
            src={url}
            alt='attached content'
            className='h-full w-full object-cover'
          />
        </div>
      ))}
    </div>
  );
});

const Content = memo(({ text }: { text?: string }) => (
  <Markdown
    components={{
      ul: ({ ...props }) => (
        <ul
          className='mb-4 list-disc pl-5'
          {...props}
        />
      ),
      ol: ({ ...props }) => (
        <ol
          className='mb-4 list-decimal pl-5'
          {...props}
        />
      ),
      a: ({ ...props }) => (
        <a
          {...props}
          className='underline'
        />
      ),
    }}
  >
    {text}
  </Markdown>
));

const MessageBubble = ({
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

  return (
    <div
      ref={ref}
      className={classNames(
        `flex animate-[fadeIn_0.3s] flex-col gap-3`,
        isAssistant ? 'items-start pb-4' : 'items-end',
      )}
    >
      <div
        className={classNames(
          'transfrom flex translate-y-9 items-center gap-2',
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
      <div
        className={classNames(
          'rounded-xl p-4',
          isAssistant
            ? 'bg-surface-hover/75 message-bubble-left'
            : 'bg-brand-dark message-bubble-right',
        )}
      >
        {showImages && !isAssistant && <Images images={images} />}

        <div
          className={classNames(
            'prose prose-slate max-w-none list-disc leading-relaxed',
            isAssistant ? 'text-ink' : 'text-canvas',
          )}
        >
          <Content text={text} />
        </div>

        {showImages && isAssistant && <Images images={images} />}
      </div>
    </div>
  );
};

export default memo(MessageBubble);
