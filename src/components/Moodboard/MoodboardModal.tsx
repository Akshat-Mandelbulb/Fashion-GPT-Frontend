import { useEffect, useState, type FC } from 'react';

import FashionLoader from '@components/FashionLoader';
import { useGenerateMoodboard } from '@network/hooks/useGenerateMoodboard';

import MoodboardDisplay from './MoodboardDisplay';
import Modal from '@components/modal';
import { type MoodboardRequest } from '@ts/Moodboard';

interface MoodboardModalProps extends MoodboardRequest {
  onClose?: () => void;
}

const MoodboardModal: FC<MoodboardModalProps> = ({
  referenceId,
  referenceType,
}) => {
  const { mutate, data, status, error } = useGenerateMoodboard();
  const [init, setInit] = useState(false);

  useEffect(() => {
    if (!init && (referenceId || referenceType)) {
      setInit(true);
      mutate({
        referenceId,
        referenceType,
      });
    }
  }, [referenceId, referenceType, mutate, init]);

  return (
    <div className='flex h-full max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#FDF8F3] shadow-2xl ring-1 ring-black/5'>
      {/* Header */}
      <div className='flex items-center justify-between border-b border-[#E5DBCE] bg-white/50 px-8 py-5 backdrop-blur-sm'>
        <div className='flex items-center gap-3'>
          <span className='flex h-8 w-8 items-center justify-center rounded-full bg-[#D4A88C]/10 text-lg'>
            ✨
          </span>
          <h3 className='font-serif text-2xl font-semibold tracking-wide text-[#5A4E48]'>
            Moodboard
          </h3>
        </div>
        <button
          onClick={Modal.close}
          className='flex h-8 w-8 items-center justify-center rounded-full text-[#A39A95] transition-all hover:bg-[#E5DBCE]/30 hover:text-[#5A4E48]'
        >
          <span className='text-xl leading-none'>&times;</span>
        </button>
      </div>

      {/* Body */}
      <div className='scrollbar-hidden flex-1 overflow-y-auto bg-[#FDF8F3] p-1'>
        {status === 'pending' && (
          <div className='flex h-full flex-col items-center justify-center pb-10 text-[#A39A95]'>
            <FashionLoader />
            <p className=''>Generating moodboard...</p>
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
                  referenceId,
                  referenceType,
                })
              }
              className='mt-4 rounded bg-[#D4A88C] px-4 py-2 text-white hover:bg-[#C49779]'
            >
              Retry
            </button>
          </div>
        )}

        {data && (
          <MoodboardDisplay
            moodboard={data.moodboard}
            images={data.images}
          />
        )}
      </div>
    </div>
  );
};

export default MoodboardModal;
