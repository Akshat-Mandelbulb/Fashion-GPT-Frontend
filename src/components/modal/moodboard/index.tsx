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
    <div className='bg-canvas flex h-full max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl shadow-2xl ring-1 ring-black/5'>
      {/* Header */}
      <div className='border-surface-hover flex items-center justify-between border-b bg-white/50 px-8 py-5 backdrop-blur-sm'>
        <div className='flex items-center gap-3'>
          <span className='bg-brand/10 flex h-8 w-8 items-center justify-center rounded-full text-lg'>
            ✨
          </span>
          <h3 className='text-ink font-serif text-2xl font-semibold tracking-wide'>
            Moodboard
          </h3>
        </div>
        <button
          onClick={Modal.close}
          className='text-ink-muted hover:bg-surface-hover/30 hover:text-ink flex h-8 w-8 items-center justify-center rounded-full transition-all'
        >
          <span className='text-xl leading-none'>&times;</span>
        </button>
      </div>

      {/* Body */}
      <div className='scrollbar-hidden bg-canvas flex-1 overflow-y-auto p-1'>
        {status === 'pending' && (
          <div className='text-ink-muted flex h-full flex-col items-center justify-center pb-10'>
            <FashionLoader />
            <p className=''>Generating moodboard...</p>
          </div>
        )}

        {status === 'error' && (
          <div className='text-ink-muted p-8 text-center'>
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
              className='bg-brand hover:bg-brand-dark mt-4 rounded px-4 py-2 text-white'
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
