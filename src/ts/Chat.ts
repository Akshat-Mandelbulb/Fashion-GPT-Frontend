import type { ResponseChatImage } from './api';

export enum MessageRole {
  USER = 'user',
  ASSISTANT = 'assistant',
}

export interface Conversation {
  createdAt: number;
  designerId: string;
  id: string;
  imageCount: number;
  messageCount: number;
  title: string;
  updatedAt: number;
}

export interface Message {
  conversationId: string;
  createdAt: number;
  id: string;
  role: MessageRole;
  text?: string;
  images?: ResponseChatImage[];
  isOptimistic?: boolean;
}
