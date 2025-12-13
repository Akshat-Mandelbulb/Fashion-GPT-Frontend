import { memo, useMemo } from 'react';
import { Virtuoso } from 'react-virtuoso';

import { LABELS } from '@constants/labels';
import useConversationsList from '@network/hooks/useConversationsList';
import { useAppSelector } from '@store';
import { messageState } from '@store/reducers/messages';

import ChatHistoryCard from './ChatHistoryCard';
import ChatCardSkeleton from './skeletons/ChatCardSkeleton';

const { NO_CONVERSATIONS_FOUND } = LABELS;

const Footer = ({ loading }: { loading: boolean }) => {
  if (!loading) return null;

  return (
    <>
      <ChatCardSkeleton />
      <ChatCardSkeleton />
      <ChatCardSkeleton />
    </>
  );
};

const EmptyPlaceholder = () => {
  return (
    <div className='text-ink-muted flex flex-1 flex-col items-center justify-center py-6'>
      <p className='text-sm'>{NO_CONVERSATIONS_FOUND}</p>
    </div>
  );
};

const ChatHistoryList = () => {
  const {
    isLoading,
    conversations,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useConversationsList();

  const { newConversationLoading } = useAppSelector(messageState);

  const conversationList = useMemo(() => {
    if (!newConversationLoading) return conversations;

    return [newConversationLoading, ...conversations];
  }, [conversations, newConversationLoading]);

  if (isLoading) {
    return (
      <>
        <ChatCardSkeleton />
        <ChatCardSkeleton />
        <ChatCardSkeleton />
      </>
    );
  }

  return (
    <div className='flex h-full w-full flex-1 flex-col overflow-y-auto'>
      <Virtuoso
        className='scrollbar relative flex h-full w-full flex-1 flex-col overflow-y-auto'
        data={conversationList}
        totalCount={conversations.length}
        itemSize={() => 64}
        itemContent={(_, data) => {
          if (typeof data === 'boolean') return <ChatCardSkeleton />;

          const { conversationId, imageCount, messageCount, title } = data;

          return (
            <ChatHistoryCard
              key={conversationId}
              conversationId={conversationId}
              title={title}
              numberOfMessages={messageCount}
              numberOfImages={imageCount}
            />
          );
        }}
        components={{
          Footer: () => <Footer loading={hasNextPage && isFetchingNextPage} />,
          EmptyPlaceholder,
          List: (props) => (
            <div
              className='p-2'
              {...props}
              style={{
                ...props.style,
                paddingTop:
                  (parseFloat(String(props.style?.paddingTop || 0)) || 0) + 10,
                paddingBottom:
                  (parseFloat(String(props.style?.paddingBottom || 0)) || 0) +
                  10,
              }}
            />
          ),
        }}
        endReached={() => hasNextPage && !isFetchingNextPage && fetchNextPage()}
      />
    </div>
  );
};

export default memo(ChatHistoryList);
