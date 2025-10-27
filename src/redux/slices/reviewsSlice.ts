import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { nanoid } from 'nanoid';  // For unique IDs

// Type for reviews (added photo: base64 string for demo)
export interface Review {
  id: string;
  name: string;
  email?: string;  // Optional
  message: string;
  rating: number;  // 1-5
  submittedAt: Date;
  photo?: string;  // Base64 image data (demo only)
}

// State type
interface ReviewsState {
  pending: Review[];
  approved: Review[];
}

// Key for localStorage
const STORAGE_KEY = 'yommytech_reviews';

// ✅ Step 1: Define a *default* initial state FIRST
const defaultState: ReviewsState = {
  pending: [],
  approved: [],
};

// ✅ Step 2: Safe load from storage
const loadFromStorage = (): ReviewsState => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored) as ReviewsState;
      } catch (e) {
        console.warn('Failed to load reviews from storage:', e);
      }
    }
  }
  return defaultState; // Return default if nothing stored or failed
};

// ✅ Step 3: Use loaded or default state
const initialState: ReviewsState = loadFromStorage();

// ✅ Step 4: Save helper
const saveToStorage = (state: ReviewsState) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
};

// ✅ Step 5: Create slice
const reviewsSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    submitReview: (state, action: PayloadAction<Omit<Review, 'id' | 'submittedAt'>>) => {
      const newReview: Review = {
        ...action.payload,
        id: nanoid(),
        submittedAt: new Date(),
      };
      state.pending.push(newReview);
      saveToStorage(state); // Persist after submit
    },
    approveReview: (state, action: PayloadAction<string>) => {
      const reviewIndex = state.pending.findIndex(r => r.id === action.payload);
      if (reviewIndex !== -1) {
        state.approved.push(state.pending[reviewIndex]);
        state.pending.splice(reviewIndex, 1);
        saveToStorage(state);
      }
    },
    rejectReview: (state, action: PayloadAction<string>) => {
      const reviewIndex = state.pending.findIndex(r => r.id === action.payload);
      if (reviewIndex !== -1) {
        state.pending.splice(reviewIndex, 1);
        saveToStorage(state);
      }
    },
  },
});

export const { submitReview, approveReview, rejectReview } = reviewsSlice.actions;
export default reviewsSlice.reducer;
