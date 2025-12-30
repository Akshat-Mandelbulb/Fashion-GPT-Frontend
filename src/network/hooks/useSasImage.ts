import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { STORAGE_KEYS } from '@constants/storage';
import { apiGetImageById } from '@network/apiCalls';
import type { StorageSasImages } from '@ts/storage';
import type { ChatImage } from '@ts/Chat';

const getStoredSasImage = (imageId?: string): ChatImage | undefined => {
  if (!imageId) return undefined;
  try {
    const stringSasImages = localStorage.getItem(STORAGE_KEYS.IMAGE_SAS_URLS);
    if (!stringSasImages) return undefined;
    const sasImages: StorageSasImages = JSON.parse(stringSasImages);
    const stored = sasImages[imageId];
    if (
      stored &&
      typeof stored.expiry === 'number' &&
      stored.expiry > Date.now()
    ) {
      return stored;
    }
  } catch {
    return undefined;
  }
  return undefined;
};

const useSasImage = (chatImage?: ChatImage) => {
  const { data: image } = useQuery({
    queryKey: QUERY_KEYS.getSasImage(chatImage?.imageId),
    queryFn: () => apiGetImageById(chatImage?.imageId || ''),
    enabled: !!chatImage?.imageId,
    initialData: () => getStoredSasImage(chatImage?.imageId),
    staleTime: (query) => {
      const data = query.state.data;
      if (!data?.expiry) return 0;
      return Math.max(0, data.expiry - Date.now());
    },
  });

  useEffect(() => {
    if (image?.imageId && image.expiry && image.expiry > Date.now()) {
      const stored = getStoredSasImage(image.imageId);
      if (stored?.expiry === image.expiry) return;

      try {
        const stringSasImages = localStorage.getItem(
          STORAGE_KEYS.IMAGE_SAS_URLS,
        );
        const sasImages: StorageSasImages = stringSasImages
          ? JSON.parse(stringSasImages)
          : {};
        sasImages[image.imageId] = image;
        localStorage.setItem(
          STORAGE_KEYS.IMAGE_SAS_URLS,
          JSON.stringify(sasImages),
        );
      } catch (error) {
        console.error('Failed to save SAS image:', error);
      }
    }
  }, [image]);

  return { image };
};

export default useSasImage;
