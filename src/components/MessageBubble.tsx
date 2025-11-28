import { LABELS } from '@constants/labels';
import type { Message } from '@ts/Chat';
import { classNames } from '@utils';

const { APP_NAME, YOU } = LABELS;

const MessageBubble = ({ role, text, images }: Message) => {
  const isAssistant = role === 'assistant';

  const showImages = images && images.length > 0;

  return (
    <div
      className={classNames(
        `animate-[fadeIn_0.3s]`,
        isAssistant
          ? 'border-surface-hover rounded-xl border bg-white p-6'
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
      <p className='text-ink leading-relaxed whitespace-pre-wrap'>{text}</p>
    </div>
  );
};

export default MessageBubble;
