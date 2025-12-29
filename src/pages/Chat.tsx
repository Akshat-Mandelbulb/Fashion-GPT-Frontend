import {
  memo,
  useEffect,
  useMemo,
  useRef,
  useState,
  type UIEvent,
} from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Modal from '@components/modal';
import { MODAL_TYPES } from '@constants/modals';
import { ROUTES } from '@constants/routes';
import useConversation from '@network/hooks/useConversation';
import useConversationMessages from '@network/hooks/useConversationsMessages';
import { useAppDispatch, useAppSelector } from '@store';
import {
  messageState,
  setCurrentConversationId,
  setNewMessageLoading,
} from '@store/reducers/messages';
import type { Message } from '@ts/Chat';
import { combineClassnames } from '@utils';

import ActiveConversation from '../components/ActiveConversation';
import EmptyChatWindow from '../components/EmptyChatWindow';
import InputArea from '../components/inputArea';

const Chat = () => {
  const navigate = useNavigate();
  const { conversationId } = useParams();
  const dispatch = useAppDispatch();
  const { currentConversationId, newMessages, newMessageLoading } =
    useAppSelector(messageState);

  const {
    data: conversation,
    isSuccess: conversationSuccess,
    error: conversationError,
  } = useConversation(conversationId ?? currentConversationId ?? '');
  const { messages, isFetching } = useConversationMessages(
    conversationSuccess,
    conversationId,
  );

  const [bottomPadding, setBottomPadding] = useState(0);

  const lastScrollTop = useRef(0);
  const messagesCountRef = useRef(0);

  const scrollRef = useRef<HTMLUListElement>(null);

  const messageList = useMemo(() => {
    const newList = [...messages, ...newMessages];
    if (newMessageLoading) newList.push(newMessageLoading as Message);
    return newList;
  }, [messages, newMessages, newMessageLoading]);

  const optimisticMessageIndex = useMemo(
    () =>
      (messageList as Message[]).findIndex(
        ({ isOptimistic }) => !!isOptimistic,
      ),
    [messageList],
  );

  const showEmptyChatWindow =
    !conversationId && !currentConversationId && messageList.length === 0;

  const showMoodboardButton =
    currentConversationId && (messages.length > 0 || newMessages.length > 1);

  useEffect(() => {
    if (conversationError && conversationError.status === 404) {
      navigate(ROUTES.CHAT, { replace: true });
    }
  }, [conversationError]);

  useEffect(() => {
    dispatch(setCurrentConversationId(conversationId));
    return () => {
      dispatch(setNewMessageLoading(false));
    };
  }, [conversationId]);

  useEffect(() => {
    setTimeout(() => {
      messagesCountRef.current = messages.length;
    }, 1000);
  }, [messages]);

  useEffect(() => {
    if (optimisticMessageIndex !== -1) {
      requestAnimationFrame(() => {
        const messageNode = document.querySelector('#optimisticId');
        if (messageNode && scrollRef.current) {
          // Scroll height - User Input container height - gap - Shimmer height
          setBottomPadding(
            scrollRef.current?.clientHeight -
              messageNode.clientHeight -
              12 -
              134,
          );
        }
        requestAnimationFrame(() => {
          if (messageNode && scrollRef.current) {
            scrollRef.current.scrollTo({
              top: scrollRef?.current?.scrollHeight,
              behavior: 'smooth',
            });
          }
        });
      });
    }
  }, [optimisticMessageIndex]);

  const handleScroll = (e: UIEvent<HTMLUListElement>) => {
    const currentScrollTop = e.currentTarget.scrollTop;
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
      {!showEmptyChatWindow && (
        <header className='bg-canvas border-b-line sticky top-0 z-10 flex w-full flex-row items-center justify-between px-6 py-5 shadow'>
          {conversation?.title ? (
            <h3 className='text-ink text-2xl font-bold'>
              {conversation?.title}
            </h3>
          ) : (
            <div className='skeleton-shimmer-dark h-8 w-40 max-w-full rounded-full' />
          )}
          {showMoodboardButton && (
            <button
              onClick={() =>
                Modal.open({
                  openModalType: MODAL_TYPES.MOODBOARD_MODAL,
                  childrenProps: {
                    referenceId: currentConversationId,
                    referenceType: 'CONVERSATION',
                  },
                })
              }
              className='rounded-lg bg-linear-to-br from-[#D4A88C] to-[#C49779] px-4 py-2 text-sm font-medium text-white shadow-sm transition-transform hover:-translate-y-px hover:shadow-md'
            >
              View Moodboard
            </button>
          )}
          {messageList.length === 0 && (
            <div className='bg-sidebar absolute right-0 -bottom-1 left-0 h-1 w-full overflow-hidden'>
              <div className='animate-indeterminate bg-brand origin-left-right h-full w-full' />
            </div>
          )}
        </header>
      )}
      <div
        className={combineClassnames(
          'relative flex h-full w-full flex-1 flex-col items-center overflow-hidden px-6',
          showEmptyChatWindow ? 'justify-center pb-32' : 'justify-start',
        )}
      >
        {showEmptyChatWindow ? (
          <EmptyChatWindow />
        ) : (
          <ActiveConversation
            ref={scrollRef}
            bottomPadding={bottomPadding}
            messages={messageList}
            onScroll={handleScroll}
          />
        )}
      </div>
      <InputArea />
    </div>
  );
};

export default memo(Chat);
