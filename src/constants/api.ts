export const API_URLS = {
  IMAGES_URL: {
    UPLOAD: '/api/images/upload',
    BULK_UPLOAD: '/api/images/bulk-upload',
    DELETE: (imageId: string) => `/api/images/${imageId}`,
    GET: (imageId: string) => `/api/images/${imageId}`,
  },
  CONVERSATIONS_URL: {
    CONVERSATIONS: '/api/conversations',
    CONVERSATIONS_ID: (conversationId: string) =>
      `/api/conversations/${conversationId}`,
    CHAT: (conversationId?: string) =>
      `/api/conversations${conversationId ? `/${conversationId}` : ''}/chat`,
    UPLOAD_IMAGES: (conversationId: string) =>
      `/api/conversations/${conversationId}/images`,
    MESSAGES: (conversationId: string) =>
      `/api/conversations/${conversationId}/messages`,
  },
  COLLECTION_URL: {
    COLLECTIONS: '/api/collections',
    MANAGE_IMAGE: '/api/collections/manage-image',
    DETAILS: (id: string) => `/api/collections/${id}`,
    IMAGES: (id: string) => `/api/collections/${id}/images`,
    IMAGE_COLLECTION_IDS: (id: string) => `/api/collections/image/${id}`,
  },
  MOODBOARD_URL: {
    GENERATE: '/api/moodboards/generate',
  },
  FASHION_URL: {
    QUERY: '/api/fashion/query',
  },
  HEALTH_URL: '/api/health',
};
