import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Product {
    id: number;
    name: string;
    price: number;
    imgUrl: string;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface CartState {
    items: CartItem[];
    isOpen: boolean;
}

const initialState: CartState = {
    items: [],
    isOpen: false,
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem: (state, action: PayloadAction<Product>) => {
            if (!Array.isArray(state.items)) {
                state.items = [];
            }

            const existing = state.items.find((item) => item.id === action.payload.id);
            if (existing) {
                existing.quantity += 1;
            } else {
                state.items.push({ ...action.payload, quantity: 1 });
            }
        },
        decreaseItem: (state, action: PayloadAction<number>) => {
            if (!Array.isArray(state.items)) {
                state.items = [];
                return;
            }

            const item = state.items.find((item) => item.id === action.payload);
            if (item) {
                if (item.quantity > 1) {
                    item.quantity -= 1;
                } else {
                    state.items = state.items.filter((i) => i.id !== action.payload);
                }
            }
        },
        removeItem: (state, action: PayloadAction<number>) => {
            if (!Array.isArray(state.items)) return;
            state.items = state.items.filter((item) => item.id !== action.payload);
        },
        clearCart: (state) => {
            state.items = [];
        },
        toggleCart: (state) => {
            state.isOpen = !state.isOpen;
        },
        closeCart: (state) => {
            state.isOpen = false;
        },
        openCart: (state) => {
            state.isOpen = true;
        },
    },
});

export const {
    addItem,
    decreaseItem,
    removeItem,
    clearCart,
    toggleCart,
    closeCart,
    openCart,
} = cartSlice.actions;

export default cartSlice.reducer;
