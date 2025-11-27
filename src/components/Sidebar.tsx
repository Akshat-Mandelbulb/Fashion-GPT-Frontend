import { IoMdClose } from 'react-icons/io';

import { LABELS } from '@constants/labels';

import NewChatButton from './NewChatButton';

const { APP_NAME } = LABELS;

const Sidebar = () => {
  return (
    <>
      <div className='bg-overlay fixed inset-0 z-20 h-full w-full md:hidden' />
      <aside className='bg-sidebar border-line relative z-21 h-screen w-64 shrink-0 overflow-hidden border-e md:w-72'>
        <header className='border-b-line flex flex-col gap-2 border-b p-3'>
          <div className='flex w-full flex-row justify-between'>
            <h1 className='font-playfair text-brand text-xl font-light tracking-widest'>
              {APP_NAME}
            </h1>
            <button>
              <IoMdClose className='text-brand text-xl' />
            </button>
          </div>
          <NewChatButton />
        </header>
      </aside>
    </>
  );
};

export default Sidebar;
