import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Message } from '@ts/Chat';

interface StateMessage extends Message {
  replaceable?: boolean;
}

interface MessageState {
  messages: StateMessage[];
  loading: boolean;
  currentConversationId?: string;
}

const initialState: MessageState = {
  messages: [],
  loading: false,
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
    setMessages: (
      state,
      {
        payload,
      }: PayloadAction<{ messages: Message[]; conversationId: string }>,
    ) => {
      state.currentConversationId = payload.conversationId;
      state.messages = payload.messages;
    },
    addMessage: (
      state,
      { payload }: PayloadAction<StateMessage | StateMessage[]>,
    ) => {
      const lastMessage = state.messages[state.messages.length - 1];

      if (lastMessage?.replaceable) {
        state.messages.pop();
      }

      if (Array.isArray(payload)) {
        state.messages.push(...payload);
      } else {
        state.messages.push(payload);
      }
    },
    clearMessages: (state) => {
      state.currentConversationId = undefined;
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
