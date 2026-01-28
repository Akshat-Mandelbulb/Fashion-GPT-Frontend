import { memo, useCallback } from 'react';
import { AiOutlineDelete } from 'react-icons/ai';
import { GiLargeDress } from 'react-icons/gi';
import { FiEdit } from 'react-icons/fi';

import Modal from '@components/modal';
import SidebarMenuButton from '@components/sidebar/SidebarMenuButton';
import { MODAL_TYPES } from '@constants/modals';
import type { Conversation, ErrorMessage, Message } from '@ts/Chat';

interface ChatHeaderProps {
  messageList: (Message | ErrorMessage)[];
  showActionButtons: boolean;
  conversation?: Conversation;
  currentConversationId?: string;
}

const ChatHeader = ({
  messageList,
  showActionButtons,
  conversation,
  currentConversationId,
}: ChatHeaderProps) => {
  const showMoodboardButton = (conversation?.imageCount ?? 0) > 0;

  const handleDeleteConversation = useCallback(() => {
    if (currentConversationId) {
      Modal.open({
        openModalType: MODAL_TYPES.DELETE_CONVERSATION,
        childrenProps: { conversationId: currentConversationId },
        classNames: {
          container: 'sm:items-center',
        },
      });
    }
  }, [currentConversationId]);

  const handleViewMoodboard = useCallback(() => {
    if (currentConversationId) {
      Modal.open({
        openModalType: MODAL_TYPES.MOODBOARD_MODAL,
        childrenProps: {
          referenceId: currentConversationId,
          referenceType: 'CONVERSATION',
        },
      });
    }
  }, [currentConversationId]);

  const handleOpenOptionMenu = () => {
    Modal.open({
      openModalType: MODAL_TYPES.OPTION_MENU,
      childrenProps: {
        title: 'Options',
        items: [
          {
            label: 'View Moodboard',
            icon: GiLargeDress,
            onClick: handleViewMoodboard,
          },
          {
            label: 'Delete Conversation',
            icon: AiOutlineDelete,
            onClick: handleDeleteConversation,
          },
        ],
      },
    });
  };

  return (
    <header className='bg-canvas border-b-line sticky top-0 z-10 flex w-full flex-row items-center justify-between py-3 pr-3 shadow sm:py-4 md:px-5'>
      <SidebarMenuButton />
      {conversation?.title ? (
        <p className='text-ink line-clamp-1 w-full text-left text-base font-bold sm:text-2xl'>
          {conversation?.title}
        </p>
      ) : (
        <div className='skeleton-shimmer-dark h-8 w-40 max-w-full rounded-full' />
      )}
      {showActionButtons && (
        <>
          <div className='hidden flex-row items-center gap-2 lg:flex'>
            {showMoodboardButton && (
              <button
                onClick={handleViewMoodboard}
                className='from-brand to-brand-dark rounded-lg bg-linear-to-br p-2 text-sm font-medium text-white shadow-sm transition-transform hover:-translate-y-px hover:shadow-md md:px-4'
              >
                <p className='hidden flex-1 md:flex'>{'View Moodboard'}</p>
                <GiLargeDress className='flex-1 text-lg md:hidden' />
              </button>
            )}
            <button
              onClick={handleDeleteConversation}
              className='bg-brand rounded-lg p-2 shadow-sm transition-transform hover:-translate-y-px hover:shadow-md'
            >
              <AiOutlineDelete className='text-xl text-white' />
            </button>
          </div>
          <button
            onClick={handleOpenOptionMenu}
            className='flex lg:hidden'
          >
            <FiEdit className='text-xl text-gray-500' />
          </button>
        </>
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
