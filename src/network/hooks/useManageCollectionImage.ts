import { useMutation, useQueryClient } from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { apiManageImageInCollection } from '@network/apiCalls';
import type { RequestManageCollectionImage } from '@ts/api';

const useManageCollectionImage = () => {
  const queryClient = useQueryClient();

  return useMutation<string, Error, RequestManageCollectionImage>({
    mutationFn: (data) => apiManageImageInCollection(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.collectionsList });
    },
  });
};

export default useManageCollectionImage;
