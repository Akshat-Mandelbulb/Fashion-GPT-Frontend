import {
  useMutation,
  useQueryClient,
  type InfiniteData,
} from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { apiChatConversation } from '@network/apiCalls';
import { useAppDispatch } from '@store';
import {
  setCurrentConversationId,
  clearInputMessage,
} from '@store/reducers/messages';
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
    { conversationId, optimisticMessage }: MutationVariables,
  ) => {
    dispatch(clearInputMessage());
    dispatch(setCurrentConversationId(user.conversationId));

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
        (messages: Message[] = []) => {
          const filteredHelper = messages.filter(
            (msg) => msg.id !== optimisticMessage?.id,
          );
          return [...filteredHelper, user, assistant];
        },
      );
    }
  };

  const onMutate = async ({
    conversationId,
    optimisticMessage,
  }: MutationVariables) => {
    if (!conversationId || !optimisticMessage) {
      return { previousMessages: undefined };
    }

    await queryClient.cancelQueries({
      queryKey: QUERY_KEYS.getConversationMessages(conversationId),
    });

    const previousMessages = queryClient.getQueryData<Message[]>(
      QUERY_KEYS.getConversationMessages(conversationId),
    );

    queryClient.setQueryData(
      QUERY_KEYS.getConversationMessages(conversationId),
      (old: Message[] = []) => [...old, optimisticMessage],
    );

    return { previousMessages };
  };

  const onError = (
    _error: Error,
    { conversationId }: MutationVariables,
    context?: { previousMessages: Message[] | undefined },
  ) => {
    if (conversationId && context?.previousMessages) {
      queryClient.setQueryData(
        QUERY_KEYS.getConversationMessages(conversationId),
        context.previousMessages,
      );
    }
  };

  return useMutation({
    mutationFn: (body: MutationVariables) => apiChatConversation(body),
    onSuccess,
    onMutate,
    onError,
  });
};

interface MutationVariables extends RequestChatConversation {
  optimisticMessage?: Message;
}

export default useConversationChat;
