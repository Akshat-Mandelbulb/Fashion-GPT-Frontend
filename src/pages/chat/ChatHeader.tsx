import { memo } from 'react';
import { AiOutlineDelete } from 'react-icons/ai';
import { GiLargeDress } from 'react-icons/gi';
import { FiEdit } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

import Modal from '@components/modal';
import Dialog from '@components/modal/Dialog';
import SidebarMenuButton from '@components/SidebarMenuButton';
import { MODAL_TYPES } from '@constants/modals';
import { ROUTES } from '@constants/routes';
import useDeleteConversation from '@network/hooks/useDeleteConversation';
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
  const navigate = useNavigate();
  const { mutateAsync } = useDeleteConversation();

  const handleDelete = async () => {
    if (!currentConversationId) return;

    try {
      await mutateAsync(currentConversationId);
      navigate(ROUTES.CHAT, { replace: true });
    } catch (error) {
      console.error(`Error deleting conversation: ${error}`);
    } finally {
      Dialog.close();
    }
  };

  const handleDeleteConversation = () => {
    Dialog.open({
      title: 'Delete Conversation',
      label: 'Are you sure you want to delete this conversation?',
      cancelLabel: 'Cancel',
      confirmLabel: 'Delete',
      onCancel: () => Dialog.close(),
      onConfirm: () => handleDelete(),
      classNames: {
        confirm: 'bg-red-100 text-red-600 hover:bg-red-100 hover:text-red-600',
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
              className='rounded-lg bg-linear-to-br from-[#D4A88C] to-[#C49779] p-2 text-sm font-medium text-white shadow-sm transition-transform hover:-translate-y-px hover:shadow-md md:px-4'
            >
              <p className='hidden flex-1 md:flex'>{'View Moodboard'}</p>
              <GiLargeDress className='flex-1 text-lg md:hidden' />
            </button>
            <button
              onClick={handleDeleteConversation}
              className='bg-brand rounded-lg p-2 shadow-sm transition-transform hover:-translate-y-px hover:shadow-md'
            >
              <AiOutlineDelete className='text-xl text-white' />
            </button>
          </div>
          <div className='flex lg:hidden'>
            <FiEdit className='text-xl text-gray-500' />
          </div>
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
