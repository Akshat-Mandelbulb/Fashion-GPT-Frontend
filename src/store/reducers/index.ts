import { combineReducers } from '@reduxjs/toolkit';

import messagesReducer from './messages';
import modalReducer from './modals';

const rootReducer = combineReducers({
  messages: messagesReducer,
  modal: modalReducer,
});

export default rootReducer;
