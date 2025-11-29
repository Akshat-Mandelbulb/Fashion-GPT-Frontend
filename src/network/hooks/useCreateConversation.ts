import { useMutation, useQueryClient } from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { apiCreateConversation } from '@network/apiCalls';
import type { RequestCreateConversation, ResponseConversation } from '@ts/api';

const useCreateConversation = () => {
  const queryClient = useQueryClient();

  const insertNewChatInConversationList = (newChat: ResponseConversation) => {
    queryClient.setQueryData(
      QUERY_KEYS.conversationsList,
      (oldData: ResponseConversation[]) => {
        return [newChat, ...oldData];
      },
    );
  };

  return useMutation({
    mutationKey: QUERY_KEYS.createConversation,
    mutationFn: ({
      title,
      designer_id = 'demo-designer',
    }: RequestCreateConversation) =>
      apiCreateConversation({ title, designer_id }),
    onSuccess: insertNewChatInConversationList,
  });
};

export default useCreateConversation;
