import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import ChatWindow from '@components/ChatWindow';
import Sidebar from '@components/Sidebar';

const App = () => {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <div className='flex h-screen w-screen flex-row'>
        <Sidebar />
        <ChatWindow />
      </div>
    </QueryClientProvider>
  );
};

export default App;
