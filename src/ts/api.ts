import type { Conversation, Message } from './Chat';

export interface PaginatedResponse<T> {
  limit: number;
  offset: number;
  results: T[];
  size: number;
  total: number;
}

export interface PaginatedRequest {
  limit?: number;
  offset?: number;
}

export interface RequestCreateConversation {
  title: string;
  designerId?: string;
}

export interface RequestListConversations extends PaginatedRequest {
  designerId?: string;
}

export interface RequestChatConversation {
  conversationId: string;
  query: string;
}

export interface ResponseChatImage {
  url: string;
  description: string;
  tags?: string[];
  colors?: string[];
}

export type ResponseChatConversations = PaginatedResponse<Message>;

export type ResponseListConversations = PaginatedResponse<Conversation>;

export interface ResponseImage {
  filename: string;
  imageId: string;
  status: string;
  message: string;
  thumbnailUrl: string;
}

export interface ResponseConversationImages {
  conversationId: string;
  total: number;
  successful: number;
  failed: number;
  results: ResponseImage[];
  message: string;
}
