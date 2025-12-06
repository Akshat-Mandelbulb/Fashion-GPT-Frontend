import { memo } from 'react';
import { useParams } from 'react-router-dom';

import useConversationMessages from '@network/hooks/useConversationsMessages';

import EmptyChatWindow from './EmptyChatWindow';
import InputArea from './InputArea';
import MessageBubble, { LoadingMessage } from './MessageBubble';
import { useAppSelector } from '@store';
import { messageState } from '@store/reducers/messages';

const ChatWindow = () => {
  const { conversationId } = useParams();
  const { isLoading } = useConversationMessages(conversationId);
  const { messages } = useAppSelector(messageState);

  return (
    <div className='bg-canvas relative flex h-full flex-1 flex-col'>
      {/* Messages Area */}

      <div className='scrollbar flex-1 overflow-y-auto p-6'>
        {isLoading && messages.length === 0 ? (
          <div className='flex h-full items-center justify-center'>
            <LoadingMessage />
          </div>
        ) : messages.length === 0 ? (
          <EmptyChatWindow />
        ) : (
          <div className='mx-auto max-w-[800px] pb-[30%]'>
            {messages.map((msg, index) => (
              <MessageBubble
                key={msg.id}
                {...msg}
                shouldScroll={index === messages.length - 1}
              />
            ))}
            {isLoading && <LoadingMessage />}
          </div>
        )}
      </div>

      {/* Input Area */}
      <InputArea />
    </div>
  );
};

export default memo(ChatWindow);
