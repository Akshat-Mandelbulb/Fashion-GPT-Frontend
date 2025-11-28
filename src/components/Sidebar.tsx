import { IoIosMenu, IoMdClose } from 'react-icons/io';

import { LABELS } from '@constants/labels';

import ChatHistoryList from './ChatHistoryList';
import NewChatButton from './NewChatButton';
import { useState } from 'react';
import { classNames } from '@utils';

const { APP_NAME } = LABELS;

const Sidebar = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  return (
    <>
      <button
        onClick={() => setShowSidebar(true)}
        className='absolute top-2 left-2 z-1 flex h-9 w-9 items-center justify-center rounded-md outline-0 focus:ring-2 focus:ring-white focus:outline-hidden focus:ring-inset active:opacity-50 md:hidden'
      >
        <IoIosMenu className='text-brand text-xl' />
      </button>
      <button
        onClick={() => setShowSidebar(false)}
        className={classNames(
          'bg-overlay fixed inset-0 z-20 h-full w-full transition-opacity duration-300 md:hidden',
          showSidebar
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0',
        )}
      />
      <aside
        className={classNames(
          'bg-sidebar border-line fixed z-21 flex h-screen w-64 shrink-0 transform flex-col overflow-hidden border-e transition-transform duration-300 md:relative md:w-72 md:translate-x-0 md:transform-none',
          showSidebar ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className='border-b-line flex flex-col gap-2 border-b p-3'>
          <div className='flex w-full flex-row justify-between'>
            <h1 className='font-playfair text-brand text-xl font-light tracking-widest'>
              {APP_NAME}
            </h1>
            <button
              onClick={() => setShowSidebar(false)}
              className='md:hidden'
            >
              <IoMdClose className='text-brand text-xl' />
            </button>
          </div>
          <NewChatButton />
        </div>
        <ChatHistoryList />
      </aside>
    </>
  );
};

export default Sidebar;
