import { useMutation, type UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

import { apiGenerateMoodboard } from '../apiCalls';

import type { Moodboard, MoodboardRequest } from '@ts/Moodboard';

export const useGenerateMoodboard = (
  options?: UseMutationOptions<Moodboard, AxiosError, MoodboardRequest>,
) => {
  return useMutation({
    mutationFn: (body: MoodboardRequest) => apiGenerateMoodboard(body),
    ...options,
  });
};
