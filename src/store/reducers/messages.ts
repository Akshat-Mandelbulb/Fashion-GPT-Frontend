import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Message } from '@ts/Chat';

interface MessageState {
  newMessages: Message[];
  newConversationLoading?: boolean;
  newMessageLoading?: Partial<Message>;
  currentConversationId?: string;
}

const initialState: MessageState = {
  newMessages: [],
};

const messageSlice = createSlice({
  name: 'message',
  initialState,
  reducers: {
    setCurrentConversationId: (
      state,
      { payload }: PayloadAction<string | undefined>,
    ) => {
      if (
        state.currentConversationId &&
        state.currentConversationId !== payload
      ) {
        state.newMessages = [];
      }
      state.currentConversationId = payload;
    },
    setNewConversationLoading: (state, { payload }: PayloadAction<boolean>) => {
      state.newConversationLoading = payload;
    },
    setAddNewMessage: (state, { payload }: PayloadAction<Message>) => {
      state.newMessages = [...state.newMessages, payload];
    },
    clearNewMessages: (state) => {
      state.newMessages = [];
    },
    setNewMessageLoading: (state, { payload }: PayloadAction<boolean>) => {
      state.newMessageLoading = payload ? { createdAt: Date.now() } : undefined;
    },
  },
});

export const {
  setCurrentConversationId,
  setNewConversationLoading,
  setAddNewMessage,
  clearNewMessages,
  setNewMessageLoading,
} = messageSlice.actions;
export const messageState = (state: { messages: MessageState }) =>
  state.messages;
export default messageSlice.reducer;
