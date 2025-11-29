export const QUERY_KEYS = {
  conversationsList: ['conversations'],
  createConversation: ['conversations'],
  getConversation: (conversationId: string) => ['conversation', conversationId],
  conversationChat: (conversationId: string) => [
    'conversation',
    conversationId,
    'chat',
  ],
};
