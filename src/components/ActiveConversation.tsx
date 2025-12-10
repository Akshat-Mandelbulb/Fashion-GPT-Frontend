import {
  memo,
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
  type UIEvent,
  type UIEventHandler,
} from 'react';

import type { Message, MessageSection } from '@ts/Chat';
import { classNames, getDisplayDate } from '@utils';

import LoadingChatWindow from './skeletons/LoadingChatWindow';
import MessageSections from './MessageSections';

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
  const [scrollbarHeight, setScrollbarHeight] = useState(0);
  const [scrollbarTop, setScrollbarTop] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragInfo = useRef({ startY: 0, startScrollTop: 0 });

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

  useEffect(() => {
    if (ref.current) {
      const { clientHeight, scrollHeight } = ref.current;
      const heightPercentage = (clientHeight / scrollHeight) * 100;
      setScrollbarHeight(heightPercentage);
    }
  }, [messageSections]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !ref.current) return;

      const { clientHeight, scrollHeight } = ref.current;
      const deltaY = e.clientY - dragInfo.current.startY;

      const deltaPercentage = deltaY / clientHeight;
      const scrollDelta = deltaPercentage * scrollHeight;

      ref.current.scrollTop = dragInfo.current.startScrollTop + scrollDelta;
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, ref]);

  const handleScroll = (e: UIEvent<HTMLUListElement>) => {
    onScroll(e);
    const { scrollHeight, scrollTop } = e.currentTarget;
    const topPercentage = (scrollTop / scrollHeight) * 100;
    setScrollbarTop(topPercentage);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault(); // Prevent text selection while dragging
    e.stopPropagation();

    if (ref.current) {
      setIsDragging(true);
      dragInfo.current = {
        startY: e.clientY,
        startScrollTop: ref.current.scrollTop,
      };
    }
  };

  return (
    <>
      <ul
        ref={ref}
        className='scrollbar-hidden flex w-full max-w-[1000px] flex-col gap-4 overflow-y-auto p-6'
        style={{ paddingBottom: bottomPadding }}
        onScroll={handleScroll}
      >
        {hasMessages ? (
          <MessageSections messageSections={messageSections} />
        ) : (
          <LoadingChatWindow />
        )}
      </ul>
      <div
        className={classNames(
          'absolute right-0 bottom-0 h-full bg-transparent px-0.5 py-1',
          scrollbarHeight >= 100 ? 'opacity-0' : 'opacity-100',
        )}
      >
        <div
          className='bg-line hover:bg-brand relative w-2 rounded-full transition-colors duration-300'
          style={{ height: `${scrollbarHeight}%`, top: `${scrollbarTop}%` }}
          onMouseDown={handleMouseDown}
        />
      </div>
    </>
  );
};

export default memo(ActiveConversation);
