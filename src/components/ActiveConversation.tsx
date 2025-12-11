import { memo, useMemo, type RefObject, type UIEventHandler } from 'react';

import type { Message, MessageSection } from '@ts/Chat';
import { getDisplayDate } from '@utils';

import LoadingChatWindow from './skeletons/LoadingChatWindow';
import MessageSections from './MessageSections';
import Scrollbar from './Scrollbar';

interface ActiveConversationProps {
  ref: RefObject<HTMLUListElement | null>;
  messages: Message[];
  bottomPadding: number;
  onScroll: UIEventHandler<HTMLUListElement>;
}

const ActiveConversation = ({
  ref,
  bottomPadding,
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
      <ul
        ref={ref}
        className='scrollbar-hidden flex w-full max-w-[1000px] flex-col gap-4 overflow-y-auto py-6'
        style={{ paddingBottom: bottomPadding }}
        onScroll={onScroll}
      >
        {hasMessages ? (
          <MessageSections messageSections={messageSections} />
        ) : (
          <LoadingChatWindow />
        )}
        <Scrollbar />
      </ul>
    </>
  );
};

export default memo(ActiveConversation);
