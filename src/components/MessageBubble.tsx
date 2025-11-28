import type { Message } from '@ts/Chat';

const MessageBubble = ({ role, text, images }: Message) => {
  const isAssistant = role === 'assistant';

  return (
    <div
      className={`animate-[fadeIn_0.3s] ${isAssistant ? 'border-surface-hover rounded-xl border bg-white p-6' : ''}`}
    >
      {/* Role Label */}
      <div className='text-brand mb-3 text-sm font-semibold tracking-wider uppercase'>
        {isAssistant ? 'FashNova AI' : 'You'}
      </div>

      {/* Image Grid (if images exist) */}
      {images && images.length > 0 && (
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
      <div className='text-ink leading-relaxed whitespace-pre-wrap'>{text}</div>
    </div>
  );
};

export default MessageBubble;
