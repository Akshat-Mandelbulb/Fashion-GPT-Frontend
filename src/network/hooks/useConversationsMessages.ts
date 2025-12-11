import type { AxiosError } from 'axios';
import { useQuery } from '@tanstack/react-query';

import { apiGetConversationMessages } from '@network/apiCalls';
import { QUERY_KEYS } from '@constants/query';
import { useAppDispatch } from '@store';
import {
  clearInputMessage,
  setNewMessageLoading,
} from '@store/reducers/messages';

const useConversationMessages = (
  enabled?: boolean,
  conversationId?: string,
) => {
  const dispatch = useAppDispatch();
  const { data: messages = [], ...rest } = useQuery({
    enabled: !!conversationId && enabled,
    queryKey: QUERY_KEYS.getConversationMessages(conversationId!),
    queryFn: async () => {
      const response = await apiGetConversationMessages(conversationId!);
      dispatch(clearInputMessage());
      dispatch(setNewMessageLoading(false));
      return response;
    },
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
