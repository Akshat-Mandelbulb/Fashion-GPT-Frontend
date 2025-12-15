import { useMemo } from 'react';
import {
  useInfiniteQuery,
  type InfiniteData,
  type QueryKey,
} from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { apiListCollections } from '@network/apiCalls';
import type { ResponseListCollections } from '@ts/api';
import { useAppSelector } from '@store';
import { collectionState } from '@store/reducers/collections';
import type { Collection } from '@ts/Chat';

const useCollectionList = (enabled: boolean = true) => {
  const { newCollections } = useAppSelector(collectionState);

  const { data, ...rest } = useInfiniteQuery<
    ResponseListCollections,
    Error,
    InfiniteData<ResponseListCollections>,
    QueryKey,
    number
  >({
    queryKey: QUERY_KEYS.collectionsList,
    queryFn: ({ pageParam }) => apiListCollections({ offset: pageParam }),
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

  const collections: Collection[] = useMemo(() => {
    const resultsCollections = (data?.pages ?? []).flatMap(
      ({ results }) => results,
    );

    return [...newCollections, ...resultsCollections];
  }, [data, newCollections]);
  const total = useMemo(() => data?.pages?.[0]?.total ?? 0, [data]);

  return { ...rest, collections, total };
};

export default useCollectionList;
