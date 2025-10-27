import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

// Type for products
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
}

// State type
interface ProductsState {
  items: Product[];
  filter: { category: string; priceRange: [number, number] };
  loading: boolean;
}

// Mock fetch (replace with real API later)
export const fetchProducts = createAsyncThunk<Product[]>(
  'products/fetchProducts',
  async () => {
    return [
      { id: 1, name: 'Sliding Aluminum Window', category: 'Windows', price: 500, image: 'https://source.unsplash.com/300x200/?aluminum,window' },
      { id: 2, name: 'French Aluminum Door', category: 'Doors', price: 800, image: 'https://source.unsplash.com/300x200/?aluminum,door' },
      { id: 3, name: 'Casement Window', category: 'Windows', price: 450, image: 'https://source.unsplash.com/300x200/?window' },
      // Add more products here (aim for 10+ for pagination/filtering)
    ];
  }
);

const initialState: ProductsState = {
  items: [],
  filter: { category: 'All', priceRange: [0, 2000] },
  loading: false,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<{ category: string; priceRange: [number, number] }>) => {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.loading = true; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      });
  },
});

export const { setFilter } = productsSlice.actions;
export default productsSlice.reducer;