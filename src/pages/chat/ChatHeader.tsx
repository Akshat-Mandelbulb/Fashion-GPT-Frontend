import { memo } from 'react';
import { AiOutlineDelete } from 'react-icons/ai';
import { useNavigate } from 'react-router-dom';

import Modal from '@components/modal';
import { MODAL_TYPES } from '@constants/modals';
import Dialog from '@components/modal/Dialog';
import useDeleteConversation from '@network/hooks/useDeleteConversation';
import type { Conversation, ErrorMessage, Message } from '@ts/Chat';
import { ROUTES } from '@constants/routes';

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
    <header className='bg-canvas border-b-line sticky top-0 z-10 flex w-full flex-row items-center justify-between px-6 py-5 shadow'>
      {conversation?.title ? (
        <h3 className='text-ink text-2xl font-bold'>{conversation?.title}</h3>
      ) : (
        <div className='skeleton-shimmer-dark h-8 w-40 max-w-full rounded-full' />
      )}
      {showActionButtons && (
        <div className='flex flex-row items-center gap-2'>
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
            className='bg-brand rounded-lg px-4 py-2 text-sm font-medium text-white shadow-sm transition-transform hover:-translate-y-px hover:shadow-md'
          >
            View Moodboard
          </button>
          <button
            onClick={handleDeleteConversation}
            className='bg-brand rounded-lg p-2 shadow-sm transition-transform hover:-translate-y-px hover:shadow-md'
          >
            <AiOutlineDelete className='text-xl text-white' />
          </button>
        </div>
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
