import {
  useState,
  useRef,
  type FormEvent,
  type ChangeEvent,
  type FC,
} from 'react';
import { IoMdClose, IoMdImage } from 'react-icons/io';

import { useAppSelector } from '@store';
import { modalManager } from '@store/reducers/modals';
import useCreateCollection from '@network/hooks/useCreateCollection';

import Modal from '.';

const CreateCollectionModal: FC<undefined> = () => {
  const { modalProps } = useAppSelector(modalManager);

  const { onClose } = modalProps || {};

  const [name, setName] = useState('Favorites');
  const [description, setDescription] = useState('Favorites');
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const { mutateAsync, isPending } = useCreateCollection();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    await mutateAsync({
      name,
      description,
      userId: '',
      coverImage: coverImage || undefined,
    });
    Modal.close();
  };

  const handleClose = () => {
    onClose?.();
    Modal.close();
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className='animate-in fade-in zoom-in bg-canvas pointer-events-auto w-full max-w-xl overflow-hidden rounded-xl shadow-2xl duration-200'
    >
      <div className='border-b-line/75 flex items-center justify-between border-b px-6 pt-6 pb-3'>
        <h2 className='text-brand text-xl font-semibold'>
          Create New Collection
        </h2>
        <button
          onClick={handleClose}
          className='cursor-pointer text-gray-900'
        >
          <IoMdClose size={20} />
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className='flex flex-col'
      >
        <div className='space-y-5 px-6 pt-6'>
          <div className='space-y-1.5'>
            <label
              htmlFor='collectionName'
              className='block text-sm font-medium text-gray-700'
            >
              Collection Name
            </label>
            <input
              id='collectionName'
              type='text'
              value={name}
              maxLength={50}
              onChange={(e) => setName(e.target.value)}
              placeholder='e.g., Summer 2025, Bridal Collection'
              className='border-line focus:border-brand focus:ring-brand/50 w-full rounded-lg border px-4 py-2.5 text-gray-700 placeholder-gray-400 transition-all focus:ring-2 focus:outline-none'
              required
            />
          </div>

          <div className='space-y-1.5'>
            <span className='block text-sm font-medium text-gray-700'>
              Cover Image
            </span>
            <div
              onClick={() => fileInputRef.current?.click()}
              className='border-line hover:border-brand/50 group flex h-36 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-2 transition-all'
            >
              {previewUrl ? (
                <div className='relative h-32 w-full overflow-hidden rounded-md px-4'>
                  <img
                    src={previewUrl}
                    alt='Preview'
                    className='h-full w-full object-contain'
                  />
                  <button
                    type='button'
                    onClick={(e) => {
                      e.stopPropagation();
                      setCoverImage(null);
                      setPreviewUrl(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    className='bg-canvas/80 text-brand absolute top-0 right-0 cursor-pointer rounded-full p-1 shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-red-500'
                  >
                    <IoMdClose size={16} />
                  </button>
                </div>
              ) : (
                <>
                  <div className='bg-brand/10 text-brand rounded-full p-3 transition-transform group-hover:scale-110'>
                    <IoMdImage size={24} />
                  </div>
                  <div className='text-center'>
                    <p className='text-sm font-medium text-gray-700 group-hover:text-gray-900'>
                      Click to upload cover image
                    </p>
                    <p className='text-xs text-gray-500'>
                      SVG, PNG, JPG or GIF (max. 2MB)
                    </p>
                  </div>
                </>
              )}
              <input
                ref={fileInputRef}
                type='file'
                accept='image/*'
                className='hidden'
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setCoverImage(file);
                    setPreviewUrl(URL.createObjectURL(file));
                  }
                }}
              />
            </div>
          </div>

          <div className='space-y-1.5'>
            <label
              htmlFor='description'
              className='block text-sm font-medium text-gray-700'
            >
              Description
              <span className='font-normal text-gray-500'>(optional)</span>
            </label>
            <textarea
              id='description'
              rows={4}
              maxLength={300}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder='Describe this collection...'
              className='border-line focus:border-brand focus:ring-brand/50 w-full resize-none rounded-lg border px-4 py-2.5 text-gray-700 placeholder-gray-400 transition-all focus:ring-2 focus:outline-none'
            />
          </div>
        </div>

        <div className='border-line/75 mt-8 flex justify-end gap-3 border-t px-6 pt-4 pb-6'>
          <button
            type='button'
            onClick={onClose}
            className='border-line flex cursor-pointer items-center justify-center rounded-lg border px-6 py-2.5 text-sm font-medium text-gray-700 transition-all duration-150 outline-none active:scale-95'
          >
            <span>Cancel</span>
          </button>
          <button
            type='submit'
            disabled={isPending}
            className='bg-brand h-11 w-40 cursor-pointer rounded-lg px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-colors outline-none active:scale-95'
          >
            <span>Create Collection</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateCollectionModal;
