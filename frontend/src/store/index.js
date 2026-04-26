import { configureStore } from '@reduxjs/toolkit';
import authSlice from './authSlice';
import flightSlice from './flightSlice';
import uiSlice from './uiSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    flights: flightSlice,
    ui: uiSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});
