import { useMutation, useQueryClient } from '@tanstack/react-query';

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

const useConversationChat = (conversationId: string = '') => {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  const onSuccess = ({
    images,
    conversation_id,
    answer,
    message_id,
  }: ResponseChatConversation) => {
    dispatch(
      addMessage({
        id: message_id,
        role: MessageRole.ASSISTANT,
        text: answer,
        images,
      }),
    );

    queryClient.setQueryData(
      QUERY_KEYS.conversationChat(conversation_id),
      (list: ResponseListConversations) => {
        const conversation = list.find(({ id }) => id === conversation_id);
        if (!conversation) return list;

        return list.map((item) => {
          const { id, image_count, message_count } = item;

          if (id === conversation_id) {
            return {
              ...item,
              message_count: message_count + 1,
              image_count: image_count + images.length,
            };
          }
          return item;
        });
      },
    );
  };
  return useMutation({
    mutationKey: QUERY_KEYS.conversationChat(conversationId),
    mutationFn: (body: RequestChatConversation) => apiChatConversation(body),
    onSuccess,
  });
};

export default useConversationChat;
