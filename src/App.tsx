import { Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import Chat from '@pages/Chat';
import RootModal from '@components/modal';
import Sidebar from '@components/Sidebar';
import { ROUTES } from '@constants/routes';
import Collections from '@pages/Collections';
import CollectionDetail from '@pages/collectionDetails';

const App = () => {
  const queryClient = new QueryClient();

  console.log('Backend URL:', import.meta.env.VITE_BACKEND_URL);

  return (
    <QueryClientProvider client={queryClient}>
      <div className='flex h-screen w-screen flex-row'>
        <Sidebar />
        <Routes>
          <Route
            path={ROUTES.CHAT}
            element={<Chat />}
          />
          <Route
            path={ROUTES.CHAT_CONVERSATION}
            element={<Chat />}
          />
          <Route
            path={ROUTES.COLLECTIONS}
            element={<Collections />}
          />
          <Route
            path={ROUTES.COLLECTION_DETAILS}
            element={<CollectionDetail />}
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
