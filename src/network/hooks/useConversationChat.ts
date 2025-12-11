import { useMutation, useQueryClient } from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { apiChatConversation } from '@network/apiCalls';
import { useAppDispatch } from '@store';
import {
  setAddNewMessage,
  setCurrentConversationId,
  setNewConversationLoading,
  setNewMessageLoading,
} from '@store/reducers/messages';
import type { RequestChatConversation, ResponseChat } from '@ts/api';

type MutationVariables = RequestChatConversation;

const useConversationChat = () => {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  const onSuccess = (
    { assistant }: ResponseChat,
    { conversationId }: MutationVariables,
  ) => {
    dispatch(setAddNewMessage(assistant));
    dispatch(setNewConversationLoading(false));
    dispatch(setNewMessageLoading(false));
    dispatch(setCurrentConversationId(assistant.conversationId));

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

  return useMutation({
    mutationFn: (body: MutationVariables) => apiChatConversation(body),
    onSuccess,
  });
};

export default useConversationChat;
