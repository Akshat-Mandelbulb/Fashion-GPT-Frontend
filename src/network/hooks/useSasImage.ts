import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { STORAGE_KEYS } from '@constants/storage';
import { apiGetImageById } from '@network/apiCalls';
import type { SasImage } from '@ts/api';
import type { StorageSasImages } from '@ts/storage';

const useSasImage = (imageId: string) => {
  const [imageUrl, setImageUrl] = useState<string | undefined>();

  const { data } = useQuery({
    queryKey: QUERY_KEYS.getSasImage(imageId),
    queryFn: () => apiGetImageById(imageId),
    enabled: () => {
      const stringSasImages = localStorage.getItem(STORAGE_KEYS.IMAGE_SAS_URLS);
      if (!stringSasImages) return true;

      const sasImages: StorageSasImages = JSON.parse(stringSasImages);
      const currentImage = sasImages[imageId];

      if (!currentImage) return true;
      if (
        typeof currentImage.expiry === 'number' &&
        currentImage.expiry < Date.now()
      )
        return true;

      return false;
    },
  });

  useEffect(() => {
    if (data) {
      setSasDataInStorage(data);
    } else {
      const stringSasImages = localStorage.getItem(STORAGE_KEYS.IMAGE_SAS_URLS);
      if (!stringSasImages) return;

      const sasImages: StorageSasImages = JSON.parse(stringSasImages);
      const currentImage = sasImages[imageId];

      if (!currentImage) return;
      if (
        typeof currentImage.expiry === 'number' &&
        currentImage.expiry < Date.now()
      )
        return;

      setImageUrl(currentImage.url);
    }
  }, [data]);

  const setSasDataInStorage = (imageData: SasImage) => {
    const { imageId, ...restImageData } = imageData;
    setImageUrl(restImageData.url);

    const stringSasImages = localStorage.getItem(STORAGE_KEYS.IMAGE_SAS_URLS);
    const sasImages = stringSasImages ? JSON.parse(stringSasImages) : {};
    sasImages[imageId] = restImageData;
    localStorage.setItem(
      STORAGE_KEYS.IMAGE_SAS_URLS,
      JSON.stringify(sasImages),
    );
  };

  return { imageUrl };
};

export default useSasImage;
