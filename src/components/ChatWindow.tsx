import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';

import useConversation from '@network/hooks/useConversation';
import useConversationMessages from '@network/hooks/useConversationsMessages';
import { useAppDispatch, useAppSelector } from '@store';
import {
  messageState,
  setCurrentConversationId,
} from '@store/reducers/messages';
import type { Message } from '@ts/Chat';
import { classNames } from '@utils';

import ActiveConversation from './ActiveConversation';
import EmptyChatWindow from './EmptyChatWindow';
import InputArea from './InputArea';

const ChatWindow = () => {
  const { conversationId } = useParams();
  const dispatch = useAppDispatch();
  const { inputMessage, newMessageLoading } = useAppSelector(messageState);

  const { messages, isFetching } = useConversationMessages(conversationId);
  const { data: conversation } = useConversation(conversationId ?? '');

  const [bottomPadding, setBottomPadding] = useState(0);

  const lastScrollTop = useRef(0);
  const messagesCountRef = useRef(0);

  const scrollRef = useRef<HTMLUListElement>(null);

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

  const showEmptyChatWindow = !conversationId && messageList.length === 0;
  const hasMessages = !!conversationId && messageList.length !== 0;

  useEffect(() => {
    dispatch(setCurrentConversationId(conversationId));
  }, [conversationId]);

  useEffect(() => {
    setTimeout(() => {
      messagesCountRef.current = messages.length;
    }, 1000);
  }, [messages]);

  useEffect(() => {
    if (optimisticMessageIndex !== -1) {
      requestAnimationFrame(() => {
        const messageNode = scrollRef.current?.children[1].children[
          optimisticMessageIndex
        ] as HTMLElement;
        if (messageNode && scrollRef.current) {
          // Scroll height - header height - User Input container height - gap - Shimmer height
          setBottomPadding(
            scrollRef.current?.clientHeight -
              72 -
              messageNode.clientHeight -
              12 -
              134,
          );
        }
        requestAnimationFrame(() => {
          if (messageNode && scrollRef.current) {
            scrollRef.current.scrollTo({
              top: messageNode.offsetTop,
              behavior: 'smooth',
            });
          }
        });
      });
    }
  }, [optimisticMessageIndex]);

  const handleScroll = (e: React.UIEvent<HTMLUListElement>) => {
    const currentScrollTop = (e.target as HTMLUListElement).scrollTop;
    const diff = lastScrollTop.current - currentScrollTop;

    if (
      !isFetching &&
      messagesCountRef.current === messages.length &&
      diff > 0 &&
      bottomPadding > 0
    ) {
      setBottomPadding((prev) => Math.max(0, prev - diff));
    }

    lastScrollTop.current = currentScrollTop;
  };

  return (
    <div className='bg-canvas relative flex h-full flex-1 flex-col'>
      <div
        className={classNames(
          'relative flex h-full w-full flex-1 flex-col items-center',
          showEmptyChatWindow ? 'justify-center pb-32' : 'justify-start',
          hasMessages ? 'overflow-y-auto' : 'overflow-hidden',
        )}
      >
        {showEmptyChatWindow ? (
          <EmptyChatWindow />
        ) : (
          <ActiveConversation
            ref={scrollRef}
            bottomPadding={bottomPadding}
            conversationTitle={conversation?.title}
            messages={messageList}
            onScroll={handleScroll}
          />
        )}
      </div>
      <InputArea />
    </div>
  );
};

export default memo(ChatWindow);
