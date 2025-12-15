import { useCallback, useEffect, useRef, useState } from 'react';
import { IoIosMenu, IoMdAdd, IoMdClose } from 'react-icons/io';

import { LABELS } from '@constants/labels';
import { combineClassnames } from '@utils';

import ChatHistoryList from './ChatHistoryList';
import Collapsible from './Collapsible';
import NewChatButton from './NewChatButton';
import CollectionList from './CollectionList';
import Modal from './modal';
import { MODAL_TYPES } from '@constants/modals';

const { APP_NAME } = LABELS;

const MIN_SIDEBAR_WIDTH = 200;
const MAX_SIDEBAR_WIDTH = 500;

const Sidebar = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(300);

  const sidebarRef = useRef<HTMLElement>(null);

  const startResizing = () => {
    setIsResizing(true);
  };

  const stopResizing = useCallback(() => {
    setIsResizing(false);
  }, []);

  const resize = useCallback(
    (mouseMoveEvent: MouseEvent) => {
      if (isResizing && sidebarRef.current) {
        const newSize =
          mouseMoveEvent.clientX -
          sidebarRef.current.getBoundingClientRect().left;

        if (MIN_SIDEBAR_WIDTH <= newSize && newSize <= MAX_SIDEBAR_WIDTH)
          setSidebarWidth(newSize);
      }
    },
    [isResizing],
  );

  useEffect(() => {
    window.addEventListener('mousemove', resize);
    window.addEventListener('mouseup', stopResizing);
    return () => {
      window.removeEventListener('mousemove', resize);
      window.removeEventListener('mouseup', stopResizing);
    };
  }, [resize, stopResizing]);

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
        className={combineClassnames(
          'bg-overlay fixed inset-0 z-20 h-full w-full transition-opacity duration-300 md:hidden',
          showSidebar
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0',
        )}
      />
      <aside
        ref={sidebarRef}
        className={combineClassnames(
          'bg-sidebar fixed z-21 flex h-screen shrink-0 transform flex-row overflow-hidden border-0 transition-transform duration-300 md:relative md:w-72 md:translate-x-0 md:transform-none',
          showSidebar ? 'translate-x-0' : '-translate-x-full',
        )}
        style={{ width: sidebarWidth }}
        onMouseDown={(e) => e.preventDefault()}
      >
        <div className='flex w-full flex-1 flex-col'>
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
          <div className='h-wull flex w-full flex-1 flex-col'>
            <Collapsible
              title='Conversations'
              borderTop={false}
            >
              <ChatHistoryList />
            </Collapsible>
            <Collapsible
              title='Collections'
              actionItems={[
                <IoMdAdd
                  className='text-brand-dark cursor-pointer transition-all duration-300 hover:scale-125 active:translate-y-0.5'
                  onClick={(e) => {
                    e.stopPropagation();
                    Modal.open({
                      openModalType: MODAL_TYPES.CREATE_COLLECTION,
                    });
                  }}
                />,
              ]}
            >
              <CollectionList />
            </Collapsible>
          </div>
        </div>
        <div
          className='group bg-line relative h-full w-0.5 cursor-col-resize'
          onMouseDown={startResizing}
        >
          <div className='bg-brand absolute top-0 right-0 bottom-0 z-10 hidden w-1 opacity-60 group-hover:block' />
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
