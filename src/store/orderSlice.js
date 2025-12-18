import { createSlice } from '@reduxjs/toolkit';

const loadOrders = () => {
    try {
        const serialisedState = localStorage.getItem('orders');
        if (serialisedState === null) return [];
        return JSON.parse(serialisedState);
    } catch (e) {
        console.warn(e);
        return [];
    }
};

const initialState = {
    orders: loadOrders(),
};

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        addOrder(state, action) {
            state.orders.unshift(action.payload);
            localStorage.setItem('orders', JSON.stringify(state.orders));
        },
    },
});

export const { addOrder } = orderSlice.actions;
export default orderSlice.reducer;
