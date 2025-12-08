import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

import { apiGetConversationMessages } from '@network/apiCalls';
import { QUERY_KEYS } from '@constants/query';
import { useAppDispatch } from '@store';
import { setMessages } from '@store/reducers/messages';

const useConversationMessages = (conversationId?: string) => {
  const dispatch = useAppDispatch();

  const { data: messages = [], ...rest } = useQuery({
    enabled: !!conversationId,
    queryKey: QUERY_KEYS.getConversationMessages(conversationId!),
    queryFn: () => apiGetConversationMessages(conversationId!),
    refetchOnMount: true,
    refetchOnReconnect: true,
    refetchOnWindowFocus: false,
    staleTime: 60 * 60 * 1000,
  });

  useEffect(() => {
    if (conversationId && messages.length) {
      dispatch(setMessages({ conversationId, messages }));
    }
  }, [messages, conversationId]);

  return { ...rest };
};

export default useConversationMessages;
