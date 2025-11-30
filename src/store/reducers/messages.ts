import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Message } from '@ts/Chat';

interface MessageState {
  currentConversationId: string | null;
  messages: Message[];
  loading: boolean;
}

const initialState: MessageState = {
  currentConversationId: null,
  messages: [],
  loading: false,
};

const messageSlice = createSlice({
  name: 'message',
  initialState,
  reducers: {
    setCurrentConversationId: (
      state,
      { payload }: PayloadAction<string | null>,
    ) => {
      state.currentConversationId = payload;
    },
    setMessages: (
      state,
      {
        payload,
      }: PayloadAction<{ messages: Message[]; conversationId: string }>,
    ) => {
      state.currentConversationId = payload.conversationId;
      state.messages = payload.messages;
    },
    addMessage: (state, { payload }: PayloadAction<Message>) => {
      state.messages.push(payload);
    },
    clearMessages: (state) => {
      state.currentConversationId = null;
      state.messages = [];
    },
    setLoadingMessage: (state, { payload }: PayloadAction<boolean>) => {
      state.loading = payload;
    },
  },
});

export const {
  addMessage,
  clearMessages,
  setLoadingMessage,
  setMessages,
  setCurrentConversationId,
} = messageSlice.actions;
export const messageState = (state: { messages: MessageState }) =>
  state.messages;
export default messageSlice.reducer;
