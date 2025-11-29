import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Message } from '@ts/Chat';

interface MessageState {
  messages: Message[];
  loading: boolean;
}

const initialState: MessageState = {
  messages: [],
  loading: false,
};

const messageSlice = createSlice({
  name: 'message',
  initialState,
  reducers: {
    addMessage: (state, { payload }: PayloadAction<Message>) => {
      state.messages.push(payload);
    },
    clearMessages: (state) => {
      state.messages = [];
    },
    setLoadingMessage: (state, { payload }: PayloadAction<boolean>) => {
      state.loading = payload;
    },
  },
});

export const { addMessage, clearMessages, setLoadingMessage } =
  messageSlice.actions;
export const messageState = (state: { messages: MessageState }) =>
  state.messages;
export default messageSlice.reducer;
