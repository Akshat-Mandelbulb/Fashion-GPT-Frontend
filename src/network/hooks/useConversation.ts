import { QUERY_KEYS } from '@constants/query';
import { apiGetConversation } from '@network/apiCalls';
import { useQuery } from '@tanstack/react-query';

const useConversation = (conversationId: string) => {
  return useQuery({
    queryKey: QUERY_KEYS.getConversation(conversationId!),
    queryFn: () => apiGetConversation(conversationId),
    enabled: !!conversationId,
  });
};

export default useConversation;
