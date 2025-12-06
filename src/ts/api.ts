export interface PaginatedResponse<T> {
  limit: number;
  offset: number;
  results: T[];
  size: number;
  total: number;
}

export interface RequestCreateConversation {
  title: string;
  designerId?: string;
}

export interface RequestListConversations {
  designerId?: string;
  limit?: number;
  offset?: number;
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

export interface ResponseChatConversation {
  conversationId: string;
  messageId: string;
  answer: string;
  images: ResponseChatImage[];
  tokensUsed: number;
}

export interface ResponseConversation {
  createdAt: number;
  designerId: string;
  id: string;
  imageCount: number;
  messageCount: number;
  title: string;
  updatedAt: number;
}

export type ResponseListConversations = PaginatedResponse<ResponseConversation>;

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
