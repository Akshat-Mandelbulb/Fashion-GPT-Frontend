import { useNavigate } from 'react-router-dom';
import { IoIosArrowBack, IoMdAdd } from 'react-icons/io';
import Modal from '@components/modal';
import { MODAL_TYPES } from '@constants/modals';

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
    </div>
  );
};

export default Collections;
