import { useEffect, useMemo } from 'react';
import {
  useInfiniteQuery,
  type InfiniteData,
  type QueryKey,
} from '@tanstack/react-query';

import { apiGetConversationMessages } from '@network/apiCalls';
import { QUERY_KEYS } from '@constants/query';
import type { ResponseMessages } from '@ts/api';
import { useAppDispatch } from '@store';
import { setMessages } from '@store/reducers/messages';

const useConversationMessages = (conversationId?: string) => {
  const dispatch = useAppDispatch();

  const { data, ...rest } = useInfiniteQuery<
    ResponseMessages,
    Error,
    InfiniteData<ResponseMessages>,
    QueryKey,
    number
  >({
    enabled: !!conversationId,
    queryKey: QUERY_KEYS.getConversationMessages(conversationId!),
    queryFn: ({ pageParam }) =>
      apiGetConversationMessages(conversationId!, { offset: pageParam }),
    initialPageParam: 0,
    getNextPageParam: ({ limit, offset, total }) => {
      if (total === offset + limit) return undefined;
      return limit + offset;
    },
    refetchOnMount: true,
    refetchOnReconnect: true,
    refetchOnWindowFocus: false,
    staleTime: 60 * 60 * 1000,
  });

  const messages = useMemo(
    () => (data?.pages ?? []).flatMap((page) => page.results),
    [data],
  );
  const total = useMemo(() => data?.pages?.[0]?.total ?? 0, [data]);

  useEffect(() => {
    if (conversationId) {
      dispatch(setMessages({ conversationId, messages }));
    }
  }, [messages, conversationId, dispatch]);

  return { ...rest, total };
};

export default useConversationMessages;
