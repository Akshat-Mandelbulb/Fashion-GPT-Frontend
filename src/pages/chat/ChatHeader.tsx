import { memo } from 'react';

import Modal from '@components/modal';
import { MODAL_TYPES } from '@constants/modals';
import type { Conversation, ErrorMessage, Message } from '@ts/Chat';

interface ChatHeaderProps {
  messageList: (Message | ErrorMessage)[];
  showMoodboardButton: boolean;
  conversation?: Conversation;
  currentConversationId?: string;
}

const ChatHeader = ({
  messageList,
  showMoodboardButton,
  conversation,
  currentConversationId,
}: ChatHeaderProps) => {
  return (
    <header className='bg-canvas border-b-line sticky top-0 z-10 flex w-full flex-row items-center justify-between px-6 py-5 shadow'>
      {conversation?.title ? (
        <h3 className='text-ink text-2xl font-bold'>{conversation?.title}</h3>
      ) : (
        <div className='skeleton-shimmer-dark h-8 w-40 max-w-full rounded-full' />
      )}
      {showMoodboardButton && (
        <button
          onClick={() =>
            Modal.open({
              openModalType: MODAL_TYPES.MOODBOARD_MODAL,
              childrenProps: {
                referenceId: currentConversationId!,
                referenceType: 'CONVERSATION',
              },
            })
          }
          className='rounded-lg bg-linear-to-br from-[#D4A88C] to-[#C49779] px-4 py-2 text-sm font-medium text-white shadow-sm transition-transform hover:-translate-y-px hover:shadow-md'
        >
          View Moodboard
        </button>
      )}
      {messageList?.length === 0 && (
        <div className='bg-sidebar absolute right-0 -bottom-1 left-0 h-1 w-full overflow-hidden'>
          <div className='animate-indeterminate bg-brand origin-left-right h-full w-full' />
        </div>
      )}
    </header>
  );
};

export default memo(ChatHeader);
