import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Message } from '@ts/Chat';

interface MessageState {
  loading: boolean;
  newConversationLoading?: boolean;
  newMessageLoading?: Partial<Message>;
  inputMessage?: Message;
  currentConversationId?: string;
}

const initialState: MessageState = {
  loading: false,
  inputMessage: undefined,
};

const messageSlice = createSlice({
  name: 'message',
  initialState,
  reducers: {
    setCurrentConversationId: (
      state,
      { payload }: PayloadAction<string | undefined>,
    ) => {
      state.currentConversationId = payload;
    },
    setNewConversationLoading: (state, { payload }: PayloadAction<boolean>) => {
      state.newConversationLoading = payload;
    },
    setNewMessageLoading: (state, { payload }: PayloadAction<boolean>) => {
      state.newMessageLoading = payload ? { createdAt: Date.now() } : undefined;
    },
    setInputMessage: (state, { payload }: PayloadAction<Message>) => {
      state.inputMessage = payload;
    },
    clearInputMessage: (state) => {
      state.inputMessage = undefined;
    },
    setLoadingMessage: (state, { payload }: PayloadAction<boolean>) => {
      state.loading = payload;
    },
  },
});

export const {
  setInputMessage,
  clearInputMessage,
  setLoadingMessage,
  setCurrentConversationId,
  setNewConversationLoading,
  setNewMessageLoading,
} = messageSlice.actions;
export const messageState = (state: { messages: MessageState }) =>
  state.messages;
export default messageSlice.reducer;
