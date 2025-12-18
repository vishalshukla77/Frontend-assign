import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Simulating Async API Call
export const fetchProducts = createAsyncThunk('products/fetchProducts', async ({ page = 1, search = '' } = {}) => {
    // Using dummyjson.com for dummy data
    const limit = 10;
    const skip = (page - 1) * limit;
    let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

    if (search) {
        url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`;
    }

    const response = await fetch(url);
    const data = await response.json();
    return data.products;
});

export const fetchCategories = createAsyncThunk('products/fetchCategories', async () => {
    const response = await fetch('https://dummyjson.com/products/category-list');
    const data = await response.json();
    return data;
});

const productSlice = createSlice({
    name: 'products',
    initialState: {
        items: [],
        categories: [],
        status: 'idle', // idle | loading | succeeded | failed
        error: null,
        hasMore: true,
    },
    reducers: {
        resetProducts: (state) => {
            state.items = [];
            state.status = 'idle';
            state.hasMore = true;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                if (action.payload.length === 0) {
                    state.hasMore = false;
                } else {
                    // Avoid filtering out duplicates if the API returns separate pages correctly, 
                    // but strictly distinct ids are good practice.
                    const newItems = action.payload.filter(
                        (newItem) => !state.items.some((existingItem) => existingItem.id === newItem.id)
                    );
                    state.items = state.items.concat(newItems);
                }
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categories = action.payload;
            });
    },
});

export const { resetProducts } = productSlice.actions;
export default productSlice.reducer;
