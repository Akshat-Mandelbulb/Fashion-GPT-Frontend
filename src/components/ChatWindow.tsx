import { useRef } from 'react';

import { useAppSelector } from '@store';
import { messageState } from '@store/reducers/messages';

import EmptyChatWindow from './EmptyChatWindow';
import InputArea from './InputArea';
import MessageBubble, { LoadingMessage } from './MessageBubble';

const ChatWindow = () => {
  const messagesEndRef = useRef(null);

  const { messages, loading } = useAppSelector(messageState);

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
            {loading && <LoadingMessage />}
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
