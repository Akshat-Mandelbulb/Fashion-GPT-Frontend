import { memo } from 'react';

import { ShimmerMessageHeader } from './MessageHeader';

const ShimmerBubble = () => {
  return (
    <div
      className={'flex animate-[fadeIn_0.3s] flex-col items-start gap-3 pb-4'}
    >
      <ShimmerMessageHeader />
      <div
        className={
          'bg-surface-hover/50 message-bubble-left flex w-full max-w-[90%] flex-col gap-2 rounded-xl p-4'
        }
      >
        <div className={'skeleton-shimmer-dark h-4.5 w-[95%] rounded-full'} />
        <div className={'skeleton-shimmer-dark h-4.5 w-[95%] rounded-full'} />
        <div className={'skeleton-shimmer-dark h-4.5 w-[60%] rounded-full'} />
      </div>
    </div>
  );
};

export default memo(ShimmerBubble);
