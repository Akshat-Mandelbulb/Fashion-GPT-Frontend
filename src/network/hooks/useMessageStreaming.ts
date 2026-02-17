import { useQueryClient } from '@tanstack/react-query';

import { QUERY_KEYS } from '@constants/query';
import { streamChatConversation } from '@network/streamingCalls';
import { useAppDispatch, useAppSelector } from '@store';
import {
  appendMessageText,
  messageState,
  setAddNewConversation,
  setAddNewMessage,
  setCurrentConversationId,
  setNewConversationLoading,
  setNewMessageLoading,
  setRemoveLastMessage,
  setStatusText,
} from '@store/reducers/messages';
import type { RequestChatConversation } from '@ts/api';
import { StreamingTypeEnum, type StreamingModel } from '@ts/stream';
import { MessageType } from '@ts/Chat';

const useMessageStreaming = () => {
  const dispatch = useAppDispatch();
  const { currentConversationId } = useAppSelector(messageState);
  const queryClient = useQueryClient();

  const handleChunk = ({ type, data }: StreamingModel) => {
    switch (type) {
      case StreamingTypeEnum.STATUS:
        dispatch(setStatusText(data));
        break;
      case StreamingTypeEnum.MESSAGES:
        if (
          !currentConversationId ||
          currentConversationId === data.user.conversationId
        ) {
          dispatch(setRemoveLastMessage());
          dispatch(
            setAddNewMessage([
              { ...data.user, type: MessageType.RESPONSE },
              { ...data.assistant, type: MessageType.RESPONSE },
            ]),
          );
          dispatch(setNewMessageLoading(false));
        }
        break;
      case StreamingTypeEnum.CONVERSATION:
        dispatch(setCurrentConversationId(data.conversationId));
        dispatch(setAddNewConversation(data));
        dispatch(setNewConversationLoading(false));
        break;
      case StreamingTypeEnum.MESSAGE_CONTENT:
        dispatch(appendMessageText(data));
        break;
      default:
        break;
    }
  };

  const handleComplete = () => {
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.conversationsList,
      exact: true,
      refetchType: 'none',
    });

    if (currentConversationId) {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.getConversationMessages(currentConversationId),
        exact: true,
        refetchType: 'none',
      });
    }
  };

  const handleError = (error: any) => {
    console.error(error);
  };

  const handleStream = async (request: RequestChatConversation) => {
    return await streamChatConversation(request, {
      onChunk: handleChunk,
      onComplete: handleComplete,
      onError: handleError,
    });
  };

  return { handleStream };
};

export default useMessageStreaming;
