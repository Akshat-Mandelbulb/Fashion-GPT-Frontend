import type { AxiosError } from 'axios';
import { useQuery } from '@tanstack/react-query';

import { apiGetConversationMessages } from '@network/apiCalls';
import { QUERY_KEYS } from '@constants/query';

const useConversationMessages = (
  enabled?: boolean,
  conversationId?: string,
) => {
  const { data: messages = [], ...rest } = useQuery({
    enabled: !!conversationId && enabled,
    queryKey: QUERY_KEYS.getConversationMessages(conversationId!),
    queryFn: () => apiGetConversationMessages(conversationId!),
    retry: (_, error) => {
      const { status } = error as AxiosError;
      switch (status) {
        case 404:
          return false;
        default:
          return true;
      }
    },
    refetchOnMount: true,
    refetchOnReconnect: true,
    refetchOnWindowFocus: false,
  });

  return { ...rest, messages };
};

export default useConversationMessages;
