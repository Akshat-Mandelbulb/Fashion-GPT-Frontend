export const QUERY_KEYS = {
  conversationsList: ['conversations'],
  createConversation: ['conversations'],
  getConversation: (conversationId: string) => ['conversation', conversationId],
  getConversationMessages: (conversationId: string) => [
    'conversation',
    conversationId,
    'messages',
  ],
  conversationChat: (conversationId: string) => [
    'conversation',
    conversationId,
    'chat',
  ],
};
