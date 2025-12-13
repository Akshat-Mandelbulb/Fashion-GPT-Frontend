import { useMemo } from 'react';
import {
  useInfiniteQuery,
  type InfiniteData,
  type QueryKey,
} from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { apiListConversations } from '@network/apiCalls';
import { useAppSelector } from '@store';
import { messageState } from '@store/reducers/messages';
import type { ResponseListConversations } from '@ts/api';

const useConversationsList = (enabled: boolean = true) => {
  const { newConversations } = useAppSelector(messageState);

  const { data, ...rest } = useInfiniteQuery<
    ResponseListConversations,
    Error,
    InfiniteData<ResponseListConversations>,
    QueryKey,
    number
  >({
    queryKey: QUERY_KEYS.conversationsList,
    queryFn: ({ pageParam }) => apiListConversations({ offset: pageParam }),
    initialPageParam: 0,
    getNextPageParam: ({ limit, offset, total }) => {
      if (total < offset + limit) return undefined;
      return limit + offset;
    },
    enabled,
    refetchOnMount: true,
    refetchOnReconnect: true,
    refetchOnWindowFocus: false,
    staleTime: 60 * 60 * 1000,
  });

  const conversations = useMemo(
    () =>
      (data?.pages ?? []).flatMap(({ results }) => [
        ...newConversations,
        ...results,
      ]),
    [newConversations, data],
  );
  const total = useMemo(() => data?.pages?.[0]?.total ?? 0, [data]);

  return { ...rest, conversations, total };
};

export default useConversationsList;
