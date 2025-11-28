import { LABELS } from '@constants/labels';

const { MESSAGES, IMAGES } = LABELS;

interface ChatHistoryCardProps {
  title: string;
  numberOfMessages?: number;
  numberOfImages?: number;
  active?: boolean;
}

const ChatHistoryCard = ({
  title,
  active,
  numberOfMessages,
  numberOfImages,
}: ChatHistoryCardProps) => {
  return (
    <div
      className={`hover:bg-surface-hover relative mb-1 cursor-pointer rounded-md p-3 transition-colors duration-200 ${active ? 'bg-brand' : 'bg-transparent'}`}
    >
      <div
        className={`mb-1 truncate text-sm ${active ? 'text-white' : 'text-ink'} `}
      >
        {title}
      </div>
      <div
        className={`flex gap-2 text-xs lowercase ${active ? 'text-white' : 'text-ink-muted'} `}
      >
        <span>
          {numberOfMessages} {MESSAGES}
        </span>
        <span>
          {numberOfImages} {IMAGES}
        </span>
      </div>
    </div>
  );
};

export default ChatHistoryCard;
