import React, { useEffect, useRef, useState } from 'react';

import { classNames } from '@utils';

const Scrollbar = () => {
  const [scrollbarHeight, setScrollbarHeight] = useState(0);
  const [scrollbarTop, setScrollbarTop] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const ref = useRef<HTMLDivElement>(null);
  const dragInfo = useRef({ startY: 0, startScrollTop: 0 });

  useEffect(() => {
    const parentElement = ref.current?.parentElement;

    if (!parentElement) return;

    const { clientHeight, scrollHeight } = parentElement;
    const heightPercentage = (clientHeight / scrollHeight) * 100;
    setScrollbarHeight(heightPercentage);

    const handleParentScroll = (e: Event) => {
      const target = e.target as HTMLElement;

      if (target) {
        const { scrollHeight, scrollTop } = target;
        if (scrollHeight > 0) {
          const topPercentage = (scrollTop / scrollHeight) * 100;
          setScrollbarTop(topPercentage);
        }
      }
    };
    parentElement.addEventListener('scroll', handleParentScroll);

    return () => {
      parentElement.removeEventListener('scroll', handleParentScroll);
    };
  }, [ref]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !ref.current || !ref.current.parentElement) return;
      const { clientHeight, scrollHeight } = ref.current.parentElement;
      const deltaY = e.clientY - dragInfo.current.startY;

      const deltaPercentage = deltaY / clientHeight;
      const scrollDelta = deltaPercentage * scrollHeight;

      ref.current.parentElement.scrollTop =
        dragInfo.current.startScrollTop + scrollDelta;
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, ref]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault(); // Prevent text selection while dragging
    e.stopPropagation();

    if (ref.current?.parentElement) {
      setIsDragging(true);
      dragInfo.current = {
        startY: e.clientY,
        startScrollTop: ref.current.parentElement.scrollTop,
      };
    }
  };

  return (
    <div
      ref={ref}
      className={classNames(
        'absolute right-0 bottom-0 h-full bg-transparent px-0.5 py-1',
        scrollbarHeight >= 100 ? 'opacity-0' : 'opacity-100',
      )}
    >
      <div
        className='bg-line hover:bg-brand relative w-2 rounded-full transition-colors duration-300'
        style={{ height: `${scrollbarHeight}%`, top: `${scrollbarTop}%` }}
        onMouseDown={handleMouseDown}
      />
    </div>
  );
};

export default Scrollbar;
