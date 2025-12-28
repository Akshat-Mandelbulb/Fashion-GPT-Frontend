import { memo } from 'react';
import Markdown from 'react-markdown';

interface MessageContentProps {
  text?: string;
}

const MessageContent = ({ text = '' }: MessageContentProps) => (
  <Markdown
    components={{
      ul: ({ ...props }) => (
        <ul
          className='mb-4 list-disc pl-5'
          {...props}
        />
      ),
      ol: ({ ...props }) => (
        <ol
          className='mb-4 list-decimal pl-5'
          {...props}
        />
      ),
      a: ({ ...props }) => (
        <a
          {...props}
          className='underline'
        />
      ),
    }}
  >
    {text}
  </Markdown>
);

export default memo(MessageContent);
