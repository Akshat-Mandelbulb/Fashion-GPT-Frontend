import { useQuery } from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { apiListConversations } from '@network/apiCalls';

const useConversationsList = (enabled: boolean = true) => {
  return useQuery({
    queryKey: QUERY_KEYS.conversationsList,
    queryFn: () => apiListConversations(),
    enabled,
    refetchOnMount: true,
    refetchOnReconnect: true,
    refetchOnWindowFocus: false,
    staleTime: 60 * 60 * 1000,
  });
};

export default useConversationsList;
