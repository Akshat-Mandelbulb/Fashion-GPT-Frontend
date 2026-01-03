import FashionLoader from './FashionLoader';

const FashionAnalysisLoader = () => {
  return (
    <div className='flex flex-row items-center justify-start gap-2'>
      <FashionLoader />
      <p className='text-brand text-[12px] leading-relaxed sm:text-[16px]'>
        Analysis in progress
        <span className='inline-flex text-2xl'>
          <span className='animate-[pulse_1.4s_ease-in-out_0s_infinite]'>
            .
          </span>
          <span className='animate-[pulse_1.4s_ease-in-out_0.2s_infinite]'>
            .
          </span>
          <span className='animate-[pulse_1.4s_ease-in-out_0.4s_infinite]'>
            .
          </span>
        </span>
      </p>
    </div>
  );
};

export default FashionAnalysisLoader;
