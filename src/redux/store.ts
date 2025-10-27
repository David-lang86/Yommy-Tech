import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './slices/productsSlice';  // We'll create this next
import reviewsReducer from './slices/reviewsSlice';    // We'll create this next

export const store = configureStore({
  reducer: {
    products: productsReducer,
    reviews: reviewsReducer,
  },
});

// Types for TypeScript (helps avoid errors later)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;