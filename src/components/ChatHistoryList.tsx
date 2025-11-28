import { LABELS } from '@constants/labels';

import ChatHistoryCard from './ChatHistoryCard';

const { LOADING_CONVERSATIONS, NO_CONVERSATIONS_FOUND } = LABELS;

const ChatHistoryList = () => {
  const isLoading: boolean = false;
  const hasConversations = false;

  if (isLoading) {
    return (
      <div className='text-ink-muted flex flex-1 flex-col items-center justify-center gap-3 py-10'>
        <div className='border-line border-t-brand h-6 w-6 animate-spin rounded-full border-[3px]' />
        <p className='text-sm'>{LOADING_CONVERSATIONS}</p>
      </div>
    );
  }

  if (!hasConversations) {
    return (
      <div className='text-ink-muted flex flex-1 flex-col items-center justify-center py-6'>
        <p className='text-sm'>{NO_CONVERSATIONS_FOUND}</p>
      </div>
    );
  }

  return (
    <div className='scrollbar flex flex-1 flex-col gap-2 overflow-y-auto p-2'>
      <ChatHistoryCard
        title=''
        numberOfMessages={0}
        numberOfImages={0}
      />
    </div>
  );
};

export default ChatHistoryList;
