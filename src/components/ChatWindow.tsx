import { useRef } from 'react';

import { MessageRole, type Message } from '@ts/Chat';

import EmptyChatWindow from './EmptyChatWindow';
import InputArea from './InputArea';
import MessageBubble from './MessageBubble';

const ChatWindow = () => {
  const messagesEndRef = useRef(null);

  const messages: Message[] = [
    {
      id: '1',
      text: 'Hello',
      role: MessageRole.USER,
    },
    {
      id: '2',
      text: 'Hii How can i help you',
      role: MessageRole.ASSISTANT,
    },
  ];

  return (
    <div className='bg-canvas relative flex h-full flex-1 flex-col'>
      {/* Messages Area */}
      <div className='scrollbar flex-1 overflow-y-auto p-6'>
        {messages.length === 0 ? (
          <EmptyChatWindow />
        ) : (
          <div className='mx-auto max-w-[800px] space-y-6 pb-4'>
            {messages.map((msg) => (
              <MessageBubble
                key={msg.id}
                {...msg}
              />
            ))}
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
