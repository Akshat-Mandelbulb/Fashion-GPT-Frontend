export interface RequestCreateConversation {
  title: string;
  designer_id?: string;
}

export interface RequestListConversations {
  designer_id: string | null;
}

export interface RequestChatConversation {
  conversation_id: string;
  query: string;
}

export interface ResponseChatConversation {
  conversation_id: string;
  message_id: string;
  answer: string;
  images: string[];
  tokens_used: number;
}

export interface ResponseConversation {
  id: string;
  title: string;
  azure_index_name: string;
  designer_id: string;
  created_at: string;
  updated_at: string;
  message_count: number;
  image_count: number;
}

export type ResponseListConversations = ResponseConversation[];
