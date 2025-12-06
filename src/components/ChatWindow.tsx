import { useRef } from 'react';
import { useParams } from 'react-router-dom';

import useConversationMessages from '@network/hooks/useConversationsMessages';

import EmptyChatWindow from './EmptyChatWindow';
import InputArea from './InputArea';
import MessageBubble, { LoadingMessage } from './MessageBubble';

const ChatWindow = () => {
  const { conversationId } = useParams();
  const { messages, isLoading } = useConversationMessages(conversationId);
  const messagesEndRef = useRef(null);

  return (
    <div className='bg-canvas relative flex h-full flex-1 flex-col'>
      {/* Messages Area */}
      <div className='scrollbar flex-1 overflow-y-auto p-6'>
        {messages.length === 0 ? (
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
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <InputArea />
    </div>
  );
};

export default ChatWindow;
