import {
  useMutation,
  useQueryClient,
  type InfiniteData,
} from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { apiChatConversation } from '@network/apiCalls';
import { useAppDispatch } from '@store';
import { addMessage, setCurrentConversationId } from '@store/reducers/messages';
import type {
  RequestChatConversation,
  ResponseChat,
  ResponseListConversations,
} from '@ts/api';
import type { Message } from '@ts/Chat';

const useConversationChat = () => {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  const onSuccess = (
    { user, assistant }: ResponseChat,
    { conversationId }: RequestChatConversation,
  ) => {
    dispatch(setCurrentConversationId(user.conversationId));
    dispatch(addMessage([user, assistant]));

    queryClient.setQueryData(
      QUERY_KEYS.conversationsList,
      (list: InfiniteData<ResponseListConversations>) => {
        return {
          ...list,
          pages: list.pages?.map((page) => {
            const paginatedConversation = page.results.find(
              ({ id }) => id === user.conversationId,
            );
            if (!paginatedConversation) return page;

            return {
              ...page,
              messageCount: paginatedConversation.messageCount + 1,
              imageCount:
                paginatedConversation.imageCount +
                (user.images?.length ?? 0) +
                (assistant.images?.length ?? 0),
            };
          }),
        };
      },
    );

    if (conversationId) {
      queryClient.setQueryData(
        QUERY_KEYS.getConversationMessages(conversationId),
        (messages: Message[]) => {
          return [...messages, user, assistant];
        },
      );
    }
  };
  return useMutation({
    mutationFn: (body: RequestChatConversation) => apiChatConversation(body),
    onSuccess,
  });
};

export default useConversationChat;
