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
  collectionsList: ['collections'],
  getSasImage: (imageId: string) => ['sas_image', imageId],
  collectionImage: (imageId: string) => ['collection-image', imageId],
};
