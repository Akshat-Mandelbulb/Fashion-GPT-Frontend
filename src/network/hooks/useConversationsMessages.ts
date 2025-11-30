import { useMutation } from '@tanstack/react-query';

import { apiGetConversationMessages } from '@network/apiCalls';
import { useAppDispatch } from '@store';
import { setMessages } from '@store/reducers/messages';
import type { Message } from '@ts/Chat';

const useConversationMessages = () => {
  const dispatch = useAppDispatch();

  const onSuccess = (data: Message[], input: string) => {
    dispatch(setMessages({ messages: data, conversationId: input }));
  };

  return useMutation({
    mutationFn: (conversationId: string) =>
      apiGetConversationMessages(conversationId),
    onSuccess,
  });
};

export default useConversationMessages;
