import type { AxiosRequestConfig } from 'axios';

import { API_URLS } from '@constants/api';
import type {
  RequestChatConversation,
  RequestCreateConversation,
  RequestListConversations,
  ResponseChatConversation,
  ResponseConversation,
  ResponseConversationImages,
  ResponseListConversations,
} from '@ts/api';

import { _delete, _get, _post } from './instanceMethods';
import type { Message } from '@ts/Chat';

const { CONVERSATIONS_URL, HEALTH_URL } = API_URLS;

export const apiCreateConversation = async (
  body: RequestCreateConversation,
  config?: AxiosRequestConfig,
) => {
  try {
    const response = await _post<
      ResponseConversation,
      RequestCreateConversation | undefined
    >(CONVERSATIONS_URL.CONVERSATIONS, body, { ...config });

    return response.data;
  } catch (error) {
    console.error(`Error fetching conversations: ${error}`);
    throw error;
  }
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

export const apiGetConversationMessages = async (
  conversationId: string,
  config?: AxiosRequestConfig,
) => {
  try {
    const response = await _get<Message[]>(
      CONVERSATIONS_URL.MESSAGES(conversationId),
      config,
    );

    return response.data;
  } catch (error) {
    console.error(`Error fetching conversation messages: ${error}`);
    throw error;
  }
};

export const apiUploadConversationImages = async (
  conversationId: string,
  files: File[],
  config?: AxiosRequestConfig,
) => {
  const formData = new FormData();

  files.forEach((file) => formData.append('files', file));

  try {
    const response = await _post<ResponseConversationImages>(
      CONVERSATIONS_URL.UPLOAD_IMAGES(conversationId),
      formData,
      {
        ...config,
        headers: { ...config?.headers, 'Content-Type': 'multipart/form-data' },
      },
    );

    return response.data;
  } catch (error) {
    console.error(`Error uploading conversation images: ${error}`);
    throw error;
  }
};

export const apiChatConversation = async (
  body: RequestChatConversation,
  config?: AxiosRequestConfig,
) => {
  try {
    const response = await _post<ResponseChatConversation>(
      CONVERSATIONS_URL.CHAT(body.conversation_id),
      body,
      config,
    );

    return response.data;
  } catch (error) {
    console.error(`Error fetching conversations: ${error}`);
    throw error;
  }
};

export const healthCheck = () => {
  return _get(HEALTH_URL);
};
