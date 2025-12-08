import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Virtuoso, type VirtuosoHandle } from 'react-virtuoso';

import useConversationMessages from '@network/hooks/useConversationsMessages';
import { useAppDispatch, useAppSelector } from '@store';
import {
  messageState,
  setCurrentConversationId,
} from '@store/reducers/messages';
import type { Message } from '@ts/Chat';

import EmptyChatWindow from './EmptyChatWindow';
import InputArea from './InputArea';
import MessageBubble from './messageBubble';

const ChatWindow = () => {
  const { conversationId } = useParams();
  const dispatch = useAppDispatch();
  const { messages } = useConversationMessages(conversationId);
  const { inputMessage, newMessageLoading } = useAppSelector(messageState);

  const [bottomPadding, setBottomPadding] = useState(0);
  const lastScrollTop = useRef(0);

  const virtusoRef = useRef<VirtuosoHandle>(null);

  const messageList = useMemo(() => {
    const newList = [...messages];
    if (inputMessage) newList.push(inputMessage);
    if (inputMessage && newMessageLoading)
      newList.push(newMessageLoading as Message);
    return newList;
  }, [inputMessage, messages, newMessageLoading]);

  const optimisticMessageIndex = useMemo(
    () => messageList.findIndex(({ isOptimistic }) => !!isOptimistic),
    [messageList],
  );

  useEffect(() => {
    dispatch(setCurrentConversationId(conversationId));
  }, [conversationId]);

  useEffect(() => {
    if (optimisticMessageIndex !== -1) {
      requestAnimationFrame(() => {
        setBottomPadding(window.innerHeight);
        requestAnimationFrame(() => {
          virtusoRef?.current?.scrollToIndex({
            index: optimisticMessageIndex,
            align: 'start',
            behavior: 'smooth',
          });
        });
      });
    }
  }, [optimisticMessageIndex]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const currentScrollTop = (e.target as HTMLDivElement).scrollTop;
    const diff = lastScrollTop.current - currentScrollTop;

    if (diff > 0 && bottomPadding > 0) {
      setBottomPadding((prev) => Math.max(0, prev - diff));
    }

    lastScrollTop.current = currentScrollTop;
  };

  return (
    <div className='bg-canvas relative flex h-full flex-1 flex-col'>
      <Virtuoso
        className='scrollbar relative flex h-full w-full flex-1 flex-col overflow-y-auto'
        data={messageList}
        increaseViewportBy={200}
        ref={virtusoRef}
        onScroll={handleScroll}
        itemContent={(_, message) => (
          <MessageBubble
            key={message.id}
            {...message}
          />
        )}
        components={{
          EmptyPlaceholder: () => <EmptyChatWindow />,
          List: (props) => (
            <div
              className='mx-auto flex max-w-[1000px] flex-col gap-3 px-6'
              {...props}
              style={{
                ...props.style,
                paddingTop:
                  (parseFloat(String(props.style?.paddingTop || 0)) || 0) + 20,
                paddingBottom:
                  (parseFloat(String(props.style?.paddingBottom || 0)) || 0) +
                  20 +
                  bottomPadding,
              }}
            />
          ),
        }}
      />
      <InputArea />
    </div>
  );
};

export default memo(ChatWindow);
