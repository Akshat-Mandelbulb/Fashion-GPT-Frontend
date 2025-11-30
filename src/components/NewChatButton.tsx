import { IoMdAdd } from 'react-icons/io';

import { LABELS } from '@constants/labels';
import { useAppDispatch } from '@store';
import { clearMessages } from '@store/reducers/messages';

const { NEW_CHAT } = LABELS;

const NewChatButton = () => {
  const dispatch = useAppDispatch();

  return (
    <button
      className='border-brand text-ink hover:bg-brand flex w-full cursor-pointer flex-row items-center justify-center gap-2 rounded-md border p-3 text-sm transition-all duration-300 hover:text-white'
      onClick={() => dispatch(clearMessages())}
    >
      <IoMdAdd className='h-4 w-4' />
      <span>{NEW_CHAT}</span>
    </button>
  );
};

export default NewChatButton;
