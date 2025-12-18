import { useMemo } from 'react';
import {
  useInfiniteQuery,
  type InfiniteData,
  type QueryKey,
} from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { apiCollectionImages } from '@network/apiCalls';
import type { ResponseListImages } from '@ts/api';
import type { ChatImage } from '@ts/Chat';

const useCollectionImages = (
  collectionId?: string,
  enabled: boolean = true,
) => {
  const { data, isRefetching, isRefetchError, ...rest } = useInfiniteQuery<
    ResponseListImages,
    Error,
    InfiniteData<ResponseListImages>,
    QueryKey,
    number
  >({
    queryKey: QUERY_KEYS.collectionImage(collectionId),
    queryFn: ({ pageParam }) =>
      apiCollectionImages(collectionId!, { offset: pageParam }),
    initialPageParam: 0,
    getNextPageParam: ({ limit, offset, total }) => {
      if (total < offset + limit) return undefined;
      return limit + offset;
    },
    enabled: enabled && !!collectionId,
    refetchOnMount: true,
    refetchOnReconnect: true,
    refetchOnWindowFocus: false,
    staleTime: 60 * 60 * 1000,
  });

  const images: ChatImage[] = useMemo(() => {
    const resultsImages = (data?.pages ?? []).flatMap(({ results }) => results);

    return resultsImages;
  }, [data]);
  const total = useMemo(() => data?.pages?.[0]?.total ?? 0, [data]);
  const leftImages = useMemo(() => total - images.length, [images, total]);

  return { ...rest, images, total, leftImages };
};

export default useCollectionImages;
