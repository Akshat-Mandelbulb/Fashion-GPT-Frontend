import { useMutation, useQueryClient } from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { apiChatConversation } from '@network/apiCalls';
import { useAppDispatch, useAppSelector } from '@store';
import {
  messageState,
  setAddNewConversation,
  setAddNewMessage,
  setNewConversationLoading,
  setNewMessageLoading,
  setRemoveLastMessage,
} from '@store/reducers/messages';
import type { RequestChatConversation, ResponseChat } from '@ts/api';
import { MessageRole } from '@ts/Chat';

type MutationVariables = RequestChatConversation;

const useConversationChat = () => {
  const { currentConversationId } = useAppSelector(messageState);
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  const onSuccess = (
    { user, assistant, newConversation }: ResponseChat,
    { conversationId }: MutationVariables,
  ) => {
    if (newConversation) dispatch(setAddNewConversation(newConversation));
    dispatch(setNewConversationLoading(false));

    if (currentConversationId === user.conversationId) {
      dispatch(setRemoveLastMessage());
      dispatch(setAddNewMessage([user, assistant]));
      dispatch(setNewMessageLoading(false));
    }

    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.conversationsList,
      exact: true,
      refetchType: 'none',
    });

    if (conversationId) {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.getConversationMessages(conversationId),
        exact: true,
        refetchType: 'none',
      });
    }
  };

  const onError = () => {
    dispatch(setNewConversationLoading(false));
    dispatch(setNewMessageLoading(false));
    dispatch(
      setAddNewMessage([
        {
          conversationId: '',
          createdAt: Date.now(),
          messageId: '',
          role: MessageRole.ASSISTANT,
          error: true,
        },
      ]),
    );
  };

  return useMutation({
    mutationFn: (body: MutationVariables) => apiChatConversation(body),
    onSuccess,
    onError,
  });
};

export default useConversationChat;
