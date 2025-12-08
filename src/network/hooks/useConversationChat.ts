import { useMutation, useQueryClient } from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { apiChatConversation } from '@network/apiCalls';
import { useAppDispatch } from '@store';
import {
  setCurrentConversationId,
  setNewConversationLoading,
} from '@store/reducers/messages';
import type { RequestChatConversation, ResponseChat } from '@ts/api';

type MutationVariables = RequestChatConversation;

const useConversationChat = () => {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  const onSuccess = (
    { user }: ResponseChat,
    { conversationId }: MutationVariables,
  ) => {
    dispatch(setNewConversationLoading(false));
    dispatch(setCurrentConversationId(user.conversationId));

    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.conversationsList,
      exact: true,
      refetchType: 'active',
    });

    if (conversationId) {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.getConversationMessages(conversationId),
        exact: true,
      });
    }
  };

  return useMutation({
    mutationFn: (body: MutationVariables) => apiChatConversation(body),
    onSuccess,
  });
};

export default useConversationChat;
