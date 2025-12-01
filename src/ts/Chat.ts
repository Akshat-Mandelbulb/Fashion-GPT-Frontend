import type { ResponseChatImage } from './api';

export enum MessageRole {
  USER = 'user',
  ASSISTANT = 'assistant',
}

export interface Message {
  id: string;
  role: MessageRole;
  text?: string;
  //! Remove content key from response
  content?: string;
  images?: ResponseChatImage[];
}
