import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import productReducer from './productSlice';
import orderReducer from './orderSlice';
import { toastMiddleware } from './toastMiddleware';

export const store = configureStore({
    reducer: {
        cart: cartReducer,
        products: productReducer,
        order: orderReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(toastMiddleware),
});
