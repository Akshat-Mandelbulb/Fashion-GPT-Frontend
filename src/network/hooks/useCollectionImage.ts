import { useQuery } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

import { apiCollectionImage } from '@network/apiCalls';
import { QUERY_KEYS } from '@constants/query';

export const useCollectionImage = (imageId: string) => {
  return useQuery<void, AxiosError, string>({
    queryKey: QUERY_KEYS.collectionImage(imageId),
    queryFn: () => apiCollectionImage(imageId),
    enabled: !!imageId,
  });
};

export default useCollectionImage;
