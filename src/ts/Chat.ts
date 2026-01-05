export enum MessageRole {
  USER = 'user',
  ASSISTANT = 'assistant',
}

interface Thumbnail {
  size: string;
  url: string;
}

export interface ChatImage {
  collectionIds: string[];
  conversationId: string;
  description: string;
  expiry: number;
  filename: string;
  imageId: string;
  originalUrl: string;
  thumbnails: Thumbnail[];
  uploadedAt: number;
  isLocal?: boolean;
}

export interface Conversation {
  createdAt: number;
  designerId: string;
  conversationId: string;
  imageCount: number;
  messageCount: number;
  title: string;
  updatedAt: number;
}

export interface Message {
  conversationId: string;
  createdAt: number;
  messageId: string;
  role: MessageRole;
  text?: string;
  images?: Partial<ChatImage>[];
  isOptimistic?: boolean;
  error?: boolean;
  loading?: boolean;
}

export interface MessageSection {
  displayTime: string;
  messages: (Message | ErrorMessage)[];
}

export interface Collection {
  collectionId: string;
  name: string;
  isShared: string;
  createdAt: number;
  updatedAt: number;
  description: string;
  imageCount: number;
  coverImage?: ChatImage;
}

export interface ErrorMessage {
  message: string;
  isNetworkError?: boolean;
  retryPayload?: any;
  code?: string;
  role?: MessageRole;
  messageId?: string;
  createdAt?: number;
}
