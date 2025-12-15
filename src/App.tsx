import { Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import ChatWindow from '@components/ChatWindow';
import RootModal from '@components/modal';
import Sidebar from '@components/Sidebar';
import { ROUTES } from '@constants/routes';

const App = () => {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <div className='flex h-screen w-screen flex-row'>
        <Sidebar />
        <Routes>
          <Route
            path={ROUTES.CHAT}
            element={<ChatWindow />}
          />
          <Route
            path={ROUTES.CHAT_CONVERSATION}
            element={<ChatWindow />}
          />
          <Route
            path='*'
            element={
              <Navigate
                to={ROUTES.CHAT}
                replace
              />
            }
          />
        </Routes>
      </div>
      <RootModal />
    </QueryClientProvider>
  );
};

export default App;
