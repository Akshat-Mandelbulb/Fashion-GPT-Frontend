import { useNavigate } from 'react-router-dom';
import { IoIosArrowBack, IoMdAdd } from 'react-icons/io';
import Modal from '@components/modal';
import { MODAL_TYPES } from '@constants/modals';
import BoxWithLidIcon from '@assets/svg/BoxWithLidIcon';

const EmptyCollections = () => {
  return (
    <div className='flex flex-1 flex-col items-center justify-center gap-4 pb-5'>
      <BoxWithLidIcon className='text-ink-muted h-40 w-40' />
      <div className='flex flex-col items-center justify-center'>
        <p className='text-ink-muted text-4xl font-bold tracking-tight'>
          No Collections Yet
        </p>
        <p className='text-ink-muted'>
          Start building your first collection now
        </p>
      </div>
    </div>
  );
};

const Collections = () => {
  const navigate = useNavigate();

  return (
    <div className='bg-canvas relative flex h-full flex-1 flex-col p-6'>
      <header className='border-b-line flex flex-row items-center justify-start gap-5 border-b pb-5'>
        <IoIosArrowBack
          size={24}
          className='text-brand-dark cursor-pointer'
          role='button'
          onClick={() => navigate(-1)}
        />
        <p className='text-brand flex-1 text-3xl font-bold'>Your Collections</p>
        <button
          className='bg-brand flex cursor-pointer flex-row items-center justify-center gap-2 rounded-lg px-5 py-2.5'
          onClick={() =>
            Modal.open({ openModalType: MODAL_TYPES.CREATE_COLLECTION })
          }
        >
          <IoMdAdd
            size={18}
            className='text-white'
          />
          <p className='text-white'>New Collection</p>
        </button>
      </header>
      <main className='flex flex-1 pt-5'>
        <EmptyCollections />
      </main>
    </div>
  );
};

export default Collections;
