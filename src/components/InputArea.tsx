import { useRef, useState, type ChangeEvent } from 'react';
import { IoMdClose } from 'react-icons/io';
import { VscSend } from 'react-icons/vsc';

import UploadImageIcon from '@assets/svg/UploadImageIcon';
import { LABELS } from '@constants/labels';
import useCreateConversation from '@network/hooks/useCreateConversation';
import useConversationChat from '@network/hooks/useConversationChat';
import { useAppDispatch, useAppSelector } from '@store';
import {
  addMessage,
  messageState,
  setCurrentConversationId,
  setLoadingMessage,
} from '@store/reducers/messages';
import { MessageRole } from '@ts/Chat';

import AnimatedPlaceholder from './AnimatedPlaceholder';

const { UPLOAD_IMAGES_AND_CHAT_ABOUT_YOUR_FASHION_CHOICES } = LABELS;

const InputArea = () => {
  const dispatch = useAppDispatch();
  const { currentConversationId } = useAppSelector(messageState);

  const [inputFocused, setInputFocused] = useState(false);
  const [input, setInput] = useState('');
  const [selectedFiles] = useState([]);

  const fileInputRef = useRef(null);

  const { mutateAsync: createConversationMutation } = useCreateConversation();
  const { mutateAsync: conversationChatMutation } = useConversationChat(
    currentConversationId ?? '',
  );

  const handleSend = async () => {
    const query = input.trim();
    if (!query) return;

    setInput('');

    dispatch(
      addMessage({
        id: Date.now().toString(),
        role: MessageRole.USER,
        text: query,
        images: [],
      }),
    );

    try {
      dispatch(setLoadingMessage(true));
      let conversationId = currentConversationId;

      if (!conversationId) {
        const { id } = await createConversationMutation({
          title: 'New Chat',
        });
        dispatch(setCurrentConversationId(id));
        conversationId = id;
      }

      await conversationChatMutation({
        conversation_id: conversationId,
        query,
      });
    } catch (error) {
      console.error('Error while sending message: ', error);
    } finally {
      dispatch(setLoadingMessage(false));
    }
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {};

  const removeFile = (index: number) => {};

  return (
    <div className='border-surface-hover bg-canvas border-t p-6'>
      <div className='border-surface-hover mx-auto flex max-w-[800px] flex-col gap-2 rounded-xl border bg-white px-3 py-2.5 shadow-[0_2px_8px_rgba(212,168,140,0.1)]'>
        {/* File Previews inside Input */}
        {selectedFiles.length > 0 && (
          <div className='flex gap-2 overflow-x-auto px-1 py-2'>
            {selectedFiles.map((file, i) => (
              <div
                key={i}
                className='group border-surface-hover relative h-16 w-16 shrink-0 overflow-hidden rounded-md border'
              >
                <img
                  src={URL.createObjectURL(file)}
                  alt='preview'
                  className='h-full w-full object-cover'
                />
                <button
                  onClick={() => removeFile(i)}
                  className='bg-ink/80 hover:bg-ink absolute top-1 right-1 rounded-full p-0.5 text-white'
                >
                  <IoMdClose />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className='flex w-full items-end gap-3'>
          <button
            className='text-ink-muted hover:bg-canvas hover:text-brand cursor-pointer rounded-md p-2 transition-colors'
            title='Upload images'
          >
            <UploadImageIcon />
          </button>
          <input
            type='file'
            ref={fileInputRef}
            multiple
            accept='image/*'
            className='hidden'
            onChange={handleFileSelect}
          />

          <div className='relative flex flex-1'>
            <AnimatedPlaceholder
              hidden={input !== ''}
              animate={!inputFocused}
            />
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              onFocus={() => setInputFocused(true)}
              onBlur={() => setInputFocused(false)}
              className='text-ink max-h-[200px] flex-1 resize-none border-none bg-transparent p-2 text-[15px] leading-relaxed outline-0 focus:ring-0'
              rows={1}
            />
          </div>

          <button
            onClick={handleSend}
            disabled={selectedFiles.length > 0 && !!input.trim()}
            className='bg-brand hover:bg-brand-dark disabled:bg-line rounded-md p-2.5 text-white transition-colors disabled:cursor-not-allowed'
          >
            <VscSend className='-rotate-90' />
          </button>
        </div>
      </div>
      <div className='text-ink-muted mx-auto mt-3 max-w-[800px] text-center text-xs'>
        {UPLOAD_IMAGES_AND_CHAT_ABOUT_YOUR_FASHION_CHOICES}
      </div>
    </div>
  );
};

export default InputArea;
