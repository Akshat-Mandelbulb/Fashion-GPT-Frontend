import FashionLoader from '@components/FashionLoader';
import { useGenerateMoodboard } from '@network/hooks/useGenerateMoodboard';
import { useEffect, useState } from 'react';

import MoodboardDisplay from './MoodboardDisplay';
import Modal from '@components/modal';

interface MoodboardModalProps {
  conversationId?: string;
  collectionId?: string;
  onClose?: () => void;
}

const MoodboardModal = ({
  conversationId,
  collectionId,
}: MoodboardModalProps) => {
  const { mutate, data, status, error } = useGenerateMoodboard();
  const [init, setInit] = useState(false);

  useEffect(() => {
    if (!init && (conversationId || collectionId)) {
      setInit(true);
      mutate({
        conversationId,
        collectionId,
      });
    }
  }, [conversationId, collectionId, mutate, init]);

  return (
    <div className='flex h-full max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-xl'>
      {/* Header */}
      <div className='flex items-center justify-between border-b border-[#E5DBCE] px-6 py-4'>
        <h3 className='font-serif text-xl font-semibold text-[#5A4E48]'>
          Collection Moodboard
        </h3>
        <button
          onClick={Modal.close}
          className='text-2xl leading-none text-[#A39A95] hover:text-[#5A4E48]'
        >
          &times;
        </button>
      </div>

      {/* Body */}
      <div className='flex-1 overflow-y-auto'>
        {status === 'pending' && (
          <div className='flex h-64 flex-col items-center justify-center text-[#A39A95]'>
            <FashionLoader />
            <p className='mt-4'>Generating moodboard...</p>
          </div>
        )}

        {status === 'error' && (
          <div className='p-8 text-center text-[#A39A95]'>
            <p>Failed to generate moodboard.</p>
            <p className='mt-2 text-sm text-red-400'>
              {(error as any)?.response?.data?.detail || error.message}
            </p>
            <button
              onClick={() =>
                mutate({
                  conversationId: conversationId,
                  collectionId: collectionId,
                })
              }
              className='mt-4 rounded bg-[#D4A88C] px-4 py-2 text-white hover:bg-[#C49779]'
            >
              Retry
            </button>
          </div>
        )}

        {status === 'success' && data && <MoodboardDisplay moodboard={data} />}
      </div>
    </div>
  );
};

export default MoodboardModal;
