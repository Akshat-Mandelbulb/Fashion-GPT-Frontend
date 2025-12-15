export enum MessageRole {
  USER = 'user',
  ASSISTANT = 'assistant',
}

export interface ChatImage {
  filename: string;
  imageId: string;
  thumbnailUrl: string;
  aspectRatio?: number;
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
  images?: ChatImage[];
  isOptimistic?: boolean;
}

export interface MessageSection {
  displayTime: string;
  messages: Message[];
}

export interface Collection {
  collectionId: string;
  name: string;
  isShared: string;
  createdAt: number;
  updatedAt: number;
  cover_image_url?: string;
  description: string;
  images: string[];
}
