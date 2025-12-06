import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Navigate, Route, Routes } from 'react-router-dom';

import ChatWindow from '@components/ChatWindow';
import Sidebar from '@components/Sidebar';

const App = () => {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <div className='flex h-screen w-screen flex-row'>
        <Sidebar />
        <Routes>
          <Route
            path='/chat'
            element={<ChatWindow />}
          />
          <Route
            path='/chat/:conversationId'
            element={<ChatWindow />}
          />
          <Route
            path='*'
            element={
              <Navigate
                to='/chat'
                replace
              />
            }
          />
        </Routes>
      </div>
    </QueryClientProvider>
  );
};

export default App;
