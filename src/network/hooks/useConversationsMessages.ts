import { useQuery } from '@tanstack/react-query';

import { apiGetConversationMessages } from '@network/apiCalls';
import { QUERY_KEYS } from '@constants/query';
import { useAppDispatch } from '@store';
import {
  clearInputMessage,
  setNewMessageLoading,
} from '@store/reducers/messages';

const useConversationMessages = (conversationId?: string) => {
  const dispatch = useAppDispatch();
  const { data: messages = [], ...rest } = useQuery({
    enabled: !!conversationId,
    queryKey: QUERY_KEYS.getConversationMessages(conversationId!),
    queryFn: async () => {
      const response = await apiGetConversationMessages(conversationId!);
      dispatch(clearInputMessage());
      dispatch(setNewMessageLoading(false));
      return response;
    },
    refetchOnMount: true,
    refetchOnReconnect: true,
    refetchOnWindowFocus: false,
  });

  return { ...rest, messages };
};

export default useConversationMessages;
