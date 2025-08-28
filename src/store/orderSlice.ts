import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface OrderItem {
    id: number;
    quantity: number;
}

interface Order {
    id: number;
    address: string;
    phone: string;
    paymentMethod: string;
    items: OrderItem[];
    total: number;
    createdAt: string;
}

interface OrderState {
    orders: Record<string, Order[]>;
}

const initialState: OrderState = {
    orders: {},
};

const orderSlice = createSlice({
    name: "orders",
    initialState,
    reducers: {
        addOrder: (
            state,
            action: PayloadAction<{ userId: string; order: Order }>
        ) => {
            const { userId, order } = action.payload;
            if (!state.orders[userId]) {
                state.orders[userId] = [];
            }
            state.orders[userId].push(order);
        },
        clearOrders: (state, action: PayloadAction<{ userId: string }>) => {
            delete state.orders[action.payload.userId];
        }
    },
});

export const { addOrder, clearOrders } = orderSlice.actions;
export default orderSlice.reducer;
