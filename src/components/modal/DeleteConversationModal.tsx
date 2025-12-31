import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@constants/routes';
import useDeleteConversation from '@network/hooks/useDeleteConversation';
import type { DeleteConversationModalProps } from '@ts/modal';

import Dialog from './Dialog';
import Modal from '.';

const DeleteConversationModal: FC<DeleteConversationModalProps> = ({
  conversationId,
}) => {
  const navigate = useNavigate();
  const { mutateAsync } = useDeleteConversation();

  const handleDelete = async () => {
    if (!conversationId) return;

    try {
      await mutateAsync(conversationId);
      navigate(ROUTES.CHAT, { replace: true });
    } catch (error) {
      console.error(`Error deleting conversation: ${error}`);
    } finally {
      Modal.close();
    }
  };

  return (
    <Dialog
      title='Delete Conversation'
      label='Are you sure you want to delete this conversation?'
      cancelLabel='Cancel'
      confirmLabel='Delete'
      onCancel={Dialog.close}
      onConfirm={handleDelete}
      classNames={{
        confirm: 'bg-red-100 text-red-600 hover:bg-red-100 hover:text-red-600',
      }}
    />
  );
};

export default DeleteConversationModal;
