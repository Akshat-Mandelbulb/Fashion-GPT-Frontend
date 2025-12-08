import { memo } from 'react';
import { useParams } from 'react-router-dom';
import { Virtuoso } from 'react-virtuoso';

import useConversationMessages from '@network/hooks/useConversationsMessages';
import { useAppSelector } from '@store';
import { messageState } from '@store/reducers/messages';

import EmptyChatWindow from './EmptyChatWindow';
import InputArea from './InputArea';
import MessageBubble from './MessageBubble';

const ChatWindow = () => {
  const { conversationId } = useParams();
  useConversationMessages(conversationId);

  const { messages } = useAppSelector(messageState);

  return (
    <div className='bg-canvas relative flex h-full flex-1 flex-col'>
      <Virtuoso
        className='scrollbar relative flex h-full w-full flex-1 flex-col overflow-y-auto'
        data={messages}
        totalCount={messages.length}
        itemContent={(
          index,
          { id, createdAt, role, images, text, conversationId, replaceable },
        ) => (
          <MessageBubble
            key={id}
            id={id}
            createdAt={createdAt}
            role={role}
            images={images}
            text={text}
            conversationId={conversationId}
            shouldScroll={!!replaceable && index === messages.length - 1}
          />
        )}
        components={{
          EmptyPlaceholder: () => <EmptyChatWindow />,
          List: (props) => (
            <div
              className='mx-auto max-w-[1000px] pb-[30%]'
              {...props}
              style={{
                ...props.style,
                paddingTop:
                  (parseFloat(String(props.style?.paddingTop || 0)) || 0) + 20,
                paddingBottom:
                  (parseFloat(String(props.style?.paddingBottom || 0)) || 0) +
                  20,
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
