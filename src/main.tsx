import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';

import RootModal from '@components/modal';
import '@styles/index.css';
import '@styles/animation.scss';
import '@styles/component.scss';

import App from './App';
import store from './store';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
        <RootModal />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
