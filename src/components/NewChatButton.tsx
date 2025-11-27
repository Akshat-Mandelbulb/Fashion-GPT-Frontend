import { IoMdAdd } from 'react-icons/io';

import { LABELS } from '@constants/labels';

const { NEW_CHAT } = LABELS;

const NewChatButton = () => {
  return (
    <button className='border-brand text-ink hover:bg-brand flex w-full cursor-pointer flex-row items-center justify-center gap-2 rounded-md border p-3 text-sm transition-all duration-300 hover:text-white'>
      <IoMdAdd className='h-4 w-4' />
      <span>{NEW_CHAT}</span>
    </button>
  );
};

export default NewChatButton;
