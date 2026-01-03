import { LABELS } from '@constants/labels';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import {
  MessageRole,
  type Conversation,
  type ErrorMessage,
  type Message,
} from '@ts/Chat';
import type {
  StreamingMessageContent,
  StreamingMessages,
  StreamingMessagesData,
} from '@ts/stream';

interface MessageState {
  newConversations: Conversation[];
  newMessages: (Message | ErrorMessage)[];
  statusText: string;
  newConversationLoading?: boolean;
  newMessageLoading?: Partial<Message>;
  currentConversationId?: string;
}

const initialState: MessageState = {
  newConversations: [],
  newMessages: [],
  statusText: LABELS.ANALYSIS_IN_PROGRESS,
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
    setAddNewConversation: (
      state,
      { payload }: PayloadAction<Conversation>,
    ) => {
      state.newConversations = [payload, ...state.newConversations];
    },
    resetNewConversations: (state) => {
      state.newConversations = [];
    },
    setAddNewMessage: (
      state,
      { payload }: PayloadAction<(Message | ErrorMessage)[]>,
    ) => {
      state.newMessages = [...state.newMessages, ...payload];
    },
    setRemoveLastMessage: (state) => {
      state.newMessages = state.newMessages.slice(
        0,
        state.newMessages.length - 1,
      );
    },
    clearNewMessages: (state) => {
      state.newMessages = [];
    },
    setNewMessageLoading: (state, { payload }: PayloadAction<boolean>) => {
      state.newMessageLoading = payload ? { createdAt: Date.now() } : undefined;
    },
    clearMessageStates: (state) => {
      state.currentConversationId = undefined;
      state.newConversationLoading = false;
      state.newConversations = [];
      state.newMessageLoading = undefined;
      state.newMessages = [];
    },
    setStatusText: (state, { payload }: PayloadAction<string>) => {
      state.statusText = payload;
    },
    appendMessageText: (
      state,
      { payload }: PayloadAction<StreamingMessageContent['data']>,
    ) => {
      state.newMessages = state.newMessages.map((message) => {
        if (message.messageId === payload.messageId) {
          return {
            ...message,
            text: (message as Message).text + (payload.text ?? ''),
          };
        }
        return message;
      });
    },
  },
});

export const {
  setCurrentConversationId,
  setAddNewConversation,
  setNewConversationLoading,
  setAddNewMessage,
  setRemoveLastMessage,
  setNewMessageLoading,
  clearNewMessages,
  clearMessageStates,
  resetNewConversations,
  setStatusText,
  appendMessageText,
} = messageSlice.actions;
export const messageState = (state: { messages: MessageState }) =>
  state.messages;
export default messageSlice.reducer;
