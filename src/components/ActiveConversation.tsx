import { memo } from 'react';

import type { Message } from '@ts/Chat';

import MessageBubble from './messageBubble';

interface ActiveConversationProps {
  messages: Message[];
  bottomPadding: number;
  conversationTitle?: string;
}

const ActiveConversation = ({
  bottomPadding,
  conversationTitle,
  messages,
}: ActiveConversationProps) => {
  return (
    <>
      <header className='bg-canvas border-b-line sticky top-0 z-10 flex w-full flex-col items-start px-6 py-5 shadow'>
        {conversationTitle ? (
          <h3 className='text-ink text-2xl font-bold'>{conversationTitle}</h3>
        ) : (
          <div className='skeleton-shimmer-dark h-8 w-40 max-w-full rounded-full' />
        )}
      </header>
      <ul
        className='flex w-full max-w-[1000px] flex-col gap-3 px-6'
        style={{ paddingBottom: bottomPadding }}
      >
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            {...message}
          />
        ))}
      </ul>
    </>
  );
};

export default memo(ActiveConversation);
