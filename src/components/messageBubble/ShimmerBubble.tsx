import { memo } from 'react';
import { FaUserTie } from 'react-icons/fa6';

import { LABELS } from '@constants/labels';
import { classNames } from '@utils';

const { APP_NAME, YOU } = LABELS;

interface ShimmerBubbleProps {
  user?: boolean;
  className?: string;
  messageLineClassNames?: string[];
}

interface ShimmerMessageHeaderProps {
  user?: boolean;
}

const ShimmerMessageHeader = ({ user: isUser }: ShimmerMessageHeaderProps) => {
  return (
    <div
      className={classNames(
        'transfrom flex translate-y-9 items-center gap-2',
        isUser ? '-translate-x-1 flex-row-reverse' : 'translate-x-1 flex-row',
      )}
    >
      <div
        className={classNames(
          'flex max-h-fit min-h-12 min-w-12 items-center justify-center rounded-full p-2',
          isUser
            ? 'bg-brand-dark text-surface text-lg'
            : 'bg-surface-hover/75 text-brand text-2xl',
        )}
      >
        {isUser ? <FaUserTie /> : 'F'}
      </div>
      <div
        className={classNames(
          'flex flex-col',
          isUser ? 'items-end' : 'items-start',
        )}
      >
        <p
          className={
            'text-brand text-sm font-semibold tracking-wider uppercase'
          }
        >
          {isUser ? YOU : APP_NAME}
        </p>
        <div className={'skeleton-shimmer h-3.5 w-10 rounded-full'} />
      </div>
    </div>
  );
};

const ShimmerBubble = ({
  user: isUser,
  className = '',
  messageLineClassNames = ['w-[95%]', 'w-[95%]', 'w-[60%]'],
}: ShimmerBubbleProps) => {
  return (
    <div
      className={classNames(
        'flex w-full animate-[fadeIn_0.3s] flex-col gap-3 pb-4',
        isUser ? 'items-end' : 'items-start pb-4',
      )}
    >
      <ShimmerMessageHeader user={isUser} />
      <div
        className={classNames(
          'flex w-full max-w-[90%] flex-col gap-2 rounded-xl p-4',
          'bg-surface-hover/50',
          isUser ? 'message-bubble-right' : 'message-bubble-left',
          className,
        )}
      >
        {messageLineClassNames.map((className) => (
          <div
            className={classNames(
              'h-4.5 rounded-full',
              'skeleton-shimmer-dark',
              className,
            )}
          />
        ))}
      </div>
    </div>
  );
};

export default memo(ShimmerBubble);
