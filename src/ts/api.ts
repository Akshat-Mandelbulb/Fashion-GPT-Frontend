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

export interface ResponseChatImage {
  url: string;
  description: string;
  tags?: string[];
  colors?: string[];
}

export interface ResponseChatConversation {
  conversation_id: string;
  message_id: string;
  answer: string;
  images: ResponseChatImage[];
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

export interface ResponseImage {
  filename: string;
  image_id: string;
  status: string;
  message: string;
  thumbnail_url: string;
}

export interface ResponseConversationImages {
  conversation_id: string;
  total: number;
  successful: number;
  failed: number;
  results: ResponseImage[];
  message: string;
}
