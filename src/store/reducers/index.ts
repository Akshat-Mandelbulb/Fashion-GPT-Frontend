import { combineReducers } from '@reduxjs/toolkit';

import collectionsReducer from './collections';
import messagesReducer from './messages';
import modalReducer from './modals';

const rootReducer = combineReducers({
  collections: collectionsReducer,
  messages: messagesReducer,
  modal: modalReducer,
});

export default rootReducer;
