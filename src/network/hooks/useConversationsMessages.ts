import { useMemo } from 'react';
import {
  useInfiniteQuery,
  type InfiniteData,
  type QueryKey,
} from '@tanstack/react-query';

import { apiGetConversationMessages } from '@network/apiCalls';
import { QUERY_KEYS } from '@constants/query';
import type { ResponseChatConversations } from '@ts/api';

const useConversationMessages = (conversationId?: string) => {
  const { data, ...rest } = useInfiniteQuery<
    ResponseChatConversations,
    Error,
    InfiniteData<ResponseChatConversations>,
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
  });

  const messages = useMemo(
    () => (data?.pages ?? []).flatMap((page) => page.results),
    [data],
  );
  const total = useMemo(() => data?.pages?.[0]?.total ?? 0, [data]);

  return { ...rest, messages, total };
};

export default useConversationMessages;
