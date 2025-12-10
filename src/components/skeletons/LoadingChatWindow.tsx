import ShimmerBubble from '@components/messageBubble/ShimmerBubble';

const LoadingChatWindow = () => {
  return (
    <>
      <ShimmerBubble
        user
        className='max-w-[50%]'
        messageLineClassNames={['w-[95%]']}
      />
      <ShimmerBubble
        className='max-w-[90%]'
        messageLineClassNames={['w-[95%]', 'w-[80%]', 'w-[50%]']}
      />
      <ShimmerBubble
        user
        className='max-w-[40%]'
        messageLineClassNames={['w-[95%]']}
      />
      <ShimmerBubble
        messageLineClassNames={['w-[95%]', 'w-[90%]', 'w-[40%]']}
      />
    </>
  );
};

export default LoadingChatWindow;
