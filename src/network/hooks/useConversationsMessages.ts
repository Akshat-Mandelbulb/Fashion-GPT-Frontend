import { useQuery } from '@tanstack/react-query';

import { apiGetConversationMessages } from '@network/apiCalls';
import { QUERY_KEYS } from '@constants/query';

const useConversationMessages = (conversationId?: string) => {
  const { data: messages = [], ...rest } = useQuery({
    enabled: !!conversationId,
    queryKey: QUERY_KEYS.getConversationMessages(conversationId!),
    queryFn: () => apiGetConversationMessages(conversationId!),
    refetchOnMount: true,
    refetchOnReconnect: true,
    refetchOnWindowFocus: false,
    staleTime: 60 * 60 * 1000,
  });

  return { ...rest, messages };
};

export default useConversationMessages;
