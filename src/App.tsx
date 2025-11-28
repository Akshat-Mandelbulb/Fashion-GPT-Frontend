import ChatWindow from '@components/ChatWindow';
import Sidebar from '@components/Sidebar';

const App = () => {
  return (
    <div className='flex h-screen w-screen flex-row'>
      <Sidebar />
      <ChatWindow />
    </div>
  );
};

export default App;
