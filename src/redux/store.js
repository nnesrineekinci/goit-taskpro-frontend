import { configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';
import storageModule from 'redux-persist/lib/storage';
import { authReducer } from './auth/slice.js';
import { boardsReducer } from './boards/slice.js';
import { dashboardReducer } from './dashboard/slice.js';
import { globalReducer } from './global/slice.js';

// redux-persist is a CommonJS package: unwrap its default export if needed
const storage = storageModule.default ?? storageModule;

// only the token is saved to localStorage
const authPersistConfig = { key: 'taskpro-auth', storage, whitelist: ['token'] };

export const store = configureStore({
  reducer: {
    auth: persistReducer(authPersistConfig, authReducer),
    boards: boardsReducer,
    dashboard: dashboardReducer,
    global: globalReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: { ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER] },
    }),
});

export const persistor = persistStore(store);
