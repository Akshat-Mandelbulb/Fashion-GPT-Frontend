import {
  memo,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
} from 'react';
import { IoMdClose } from 'react-icons/io';
import { VscSend } from 'react-icons/vsc';

import UploadImageIcon from '@assets/svg/UploadImageIcon';
import { LABELS } from '@constants/labels';
import useConversationChat from '@network/hooks/useConversationChat';
import { useAppDispatch, useAppSelector } from '@store';
import {
  messageState,
  setAddNewMessage,
  setCurrentConversationId,
  setNewConversationLoading,
  setNewMessageLoading,
} from '@store/reducers/messages';
import { MessageRole, type ChatImage, type Message } from '@ts/Chat';

import AnimatedPlaceholder from './AnimatedPlaceholder';
import MemoisedImage from './MemoisedImage';

const { UPLOAD_IMAGES_AND_CHAT_ABOUT_YOUR_FASHION_CHOICES } = LABELS;

const InputArea = () => {
  const dispatch = useAppDispatch();
  const { currentConversationId } = useAppSelector(messageState);

  const [inputFocused, setInputFocused] = useState(false);
  const [input, setInput] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [inputSeparated, setInputSeparated] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const cursorRef = useRef<number>(0);

  const hasFiles = selectedFiles.length > 0;

  const { mutateAsync: conversationChatMutation } = useConversationChat();

  const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    cursorRef.current = target.selectionStart || 0;
    setInputSeparated(target.clientHeight > 50);
  };

  useLayoutEffect(() => {
    if (inputRef.current) {
      inputRef.current.setSelectionRange(cursorRef.current, cursorRef.current);
      inputRef.current.focus();
    }
  }, [inputSeparated]);

  const handleSend = async () => {
    const query = input.trim();
    const images = selectedFiles;
    if (!query) return;

    setInput('');
    setSelectedFiles([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    const imagePromises = images.map((file, index) => {
      return new Promise<Partial<ChatImage>>((resolve) => {
        const img = new Image();
        const objectUrl = URL.createObjectURL(file);

        img.onload = () => {
          const aspectRatio = img.width / img.height;

          resolve({
            filename: file.name,
            originalUrl: objectUrl,
            imageId: index.toString(),
            aspectRatio: aspectRatio,
            isLocal: true,
          });
        };

        img.onerror = () => {
          resolve({
            filename: file.name,
            originalUrl: objectUrl,
            imageId: index.toString(),
          });
        };

        img.src = objectUrl;
      });
    });

    const previewImages = await Promise.all(imagePromises);

    const optimisticId = Date.now().toString();

    const userMessage: Message = {
      messageId: optimisticId,
      role: MessageRole.USER,
      text: query,
      images: previewImages,
      createdAt: Date.now(),
      conversationId: '',
      isOptimistic: true,
    };

    dispatch(setAddNewMessage([userMessage]));
    dispatch(setCurrentConversationId(currentConversationId));
    dispatch(setNewMessageLoading(true));

    if (!currentConversationId) {
      dispatch(setNewConversationLoading(true));
    }

    conversationChatMutation({
      conversationId: currentConversationId,
      query,
      files: images,
    });
  };

  const handleImageUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const fileArray = Array.from(files);
    setSelectedFiles((prev) => [...prev, ...fileArray]);
    inputRef.current?.focus();
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    inputRef.current?.focus();
  };

  const renderTextArea = useCallback(() => {
    return (
      <textarea
        ref={inputRef}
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
        className='text-ink scrollbar field-sizing-content max-h-[200px] min-h-10 w-full flex-1 resize-none border-none bg-transparent p-2 text-[15px] leading-relaxed outline-0 focus:ring-0'
        rows={6}
        autoFocus
        onInput={handleInput}
      />
    );
  }, [input]);

  return (
    <div className='border-surface-hover bg-canvas border-t p-6'>
      <div className='border-surface-hover mx-auto flex max-w-[1000px] flex-col gap-2 rounded-xl border bg-white px-3 py-2.5 shadow-[0_2px_8px_rgba(212,168,140,0.1)]'>
        {/* File Previews inside Input */}
        {hasFiles && (
          <>
            <div className='flex gap-2 overflow-x-auto px-1 py-1'>
              {selectedFiles.map((file, i) => (
                <div
                  key={i}
                  className='group border-surface-hover relative h-16 w-16 shrink-0 overflow-hidden rounded-md border'
                >
                  <MemoisedImage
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
          </>
        )}
        {inputSeparated && (
          <div className='relative flex flex-1'>{renderTextArea()}</div>
        )}

        <div className='flex w-full items-end justify-between gap-3'>
          <button
            onClick={handleImageUpload}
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

          {!inputSeparated && (
            <div className='relative flex flex-1'>
              <AnimatedPlaceholder
                hidden={input !== ''}
                animate={!inputFocused}
              />
              {renderTextArea()}
            </div>
          )}

          <button
            onClick={handleSend}
            disabled={!input.trim()}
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

export default memo(InputArea);
