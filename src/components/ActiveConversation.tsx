import { memo, useMemo, type RefObject, type UIEventHandler } from 'react';

import type { Message, MessageSection } from '@ts/Chat';
import { getDisplayDate } from '@utils';

import LoadingChatWindow from './skeletons/LoadingChatWindow';
import MessageSections from './MessageSections';

interface ActiveConversationProps {
  ref: RefObject<HTMLUListElement | null>;
  messages: Message[];
  bottomPadding: number;
  onScroll: UIEventHandler<HTMLUListElement>;
  conversationTitle?: string;
}

const ActiveConversation = ({
  ref,
  bottomPadding,
  conversationTitle,
  messages = [],
  onScroll,
}: ActiveConversationProps) => {
  const hasMessages = messages.length !== 0;

  const messageSections = useMemo(() => {
    return Object.entries(
      messages.reduce<Record<string, Message[]>>((sections, message) => {
        const displayDate = getDisplayDate(message.createdAt);
        if (sections[displayDate]) {
          sections[displayDate].push(message);
        } else {
          sections[displayDate] = [message];
        }

        return sections;
      }, {}),
    ).map<MessageSection>(([key, value]) => ({
      displayTime: key,
      messages: value,
    }));
  }, [messages]);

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
        ref={ref}
        className='scrollbar-hidden flex w-full max-w-[1000px] flex-col gap-4 overflow-y-auto p-6'
        style={{ paddingBottom: bottomPadding }}
        onScroll={onScroll}
      >
        {hasMessages ? (
          <MessageSections messageSections={messageSections} />
        ) : (
          <LoadingChatWindow />
        )}
      </ul>
    </>
  );
};

export default memo(ActiveConversation);
