import { configureStore } from '@reduxjs/toolkit';
import gameReducer from './slices/gameSlice';
import spinnerReducer from './slices/spinnerSlice';

export const store = configureStore({
  reducer: {
    game: gameReducer,
    spinner: spinnerReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
