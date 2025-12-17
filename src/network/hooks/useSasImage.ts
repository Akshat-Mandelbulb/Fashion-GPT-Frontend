import { useQuery } from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { apiGetImageById } from '@network/apiCalls';

const useSasImage = (imageId: string) => {
  const { data } = useQuery({
    queryKey: QUERY_KEYS.getSasImage(imageId),
    queryFn: () => apiGetImageById(imageId),
    enabled: !!imageId,
  });

  return { image: data };
};

export default useSasImage;
