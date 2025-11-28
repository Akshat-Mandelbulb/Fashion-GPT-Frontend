import type { AxiosRequestConfig } from 'axios';

import { API_URLS } from '@constants/api';
import type {
  RequestChatConversation,
  RequestCreateConversation,
  RequestListConversations,
  ResponseListConversations,
} from '@ts/api';

import { _delete, _get, _post } from './instanceMethods';

const { CONVERSATIONS_URL, HEALTH_URL } = API_URLS;

export const apiCreateConversation = (
  body: RequestCreateConversation,
  config?: AxiosRequestConfig,
) => {
  return _post(CONVERSATIONS_URL.CONVERSATIONS, body, config);
};

export const apiListConversations = async (
  params?: RequestListConversations,
  config?: AxiosRequestConfig,
) => {
  try {
    const response = await _get<
      ResponseListConversations,
      RequestListConversations | undefined
    >(CONVERSATIONS_URL.CONVERSATIONS, { ...config, params });

    return response.data;
  } catch (error) {
    console.error(`Error fetching conversations: ${error}`);
    throw error;
  }
};

export const apiGetConversation = (
  conversationId: string,
  config?: AxiosRequestConfig,
) => {
  return _get(CONVERSATIONS_URL.CONVERSATIONS_ID(conversationId), config);
};

export const apiDeleteConversation = (
  conversationId: string,
  config?: AxiosRequestConfig,
) => {
  return _delete(CONVERSATIONS_URL.CONVERSATIONS_ID(conversationId), config);
};

export const apiGetConversationMessages = (
  conversationId: string,
  config?: AxiosRequestConfig,
) => {
  return _get(CONVERSATIONS_URL.MESSAGES(conversationId), config);
};

export const apiUploadConversationImages = (
  conversationId: string,
  files: File[],
  config?: AxiosRequestConfig,
) => {
  const formData = new FormData();

  files.forEach((file) => formData.append('files', file));

  return _post(
    CONVERSATIONS_URL.UPLOAD_IMAGES(conversationId),
    formData,
    config,
  );
};

export const apiChatConversation = (
  body: RequestChatConversation,
  config?: AxiosRequestConfig,
) => {
  return _post(CONVERSATIONS_URL.CHAT(body.conversation_id), body, config);
};

export const healthCheck = () => {
  return _get(HEALTH_URL);
};
