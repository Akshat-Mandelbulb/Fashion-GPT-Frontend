import {
  useMutation,
  useQueryClient,
  type InfiniteData,
} from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { apiChatConversation } from '@network/apiCalls';
import { useAppDispatch } from '@store';
import { addMessage } from '@store/reducers/messages';
import type {
  RequestChatConversation,
  ResponseChatConversation,
  ResponseListConversations,
} from '@ts/api';
import { MessageRole } from '@ts/Chat';

const useConversationChat = () => {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  const onSuccess = ({
    images,
    conversationId,
    answer,
    messageId,
  }: ResponseChatConversation) => {
    dispatch(
      addMessage({
        id: messageId,
        role: MessageRole.ASSISTANT,
        text: answer,
        images,
      }),
    );

    queryClient.setQueryData(
      QUERY_KEYS.conversationsList,
      (list: InfiniteData<ResponseListConversations>) => {
        return {
          ...list,
          pages: list.pages?.map((page) => {
            const paginatedConversation = page.results.find(
              ({ id }) => id === conversationId,
            );
            if (!paginatedConversation) return page;

            return {
              ...page,
              messageCount: paginatedConversation.messageCount + 1,
              imageCount: paginatedConversation.imageCount + images.length,
            };
          }),
        };
      },
    );
  };
  return useMutation({
    mutationFn: (body: RequestChatConversation) => apiChatConversation(body),
    onSuccess,
  });
};

export default useConversationChat;
