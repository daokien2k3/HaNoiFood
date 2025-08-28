import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import {
    FLUSH,
    PAUSE,
    PERSIST,
    persistReducer,
    persistStore,
    PURGE,
    REGISTER,
    REHYDRATE,
} from "redux-persist";
import cartReducer from "./cartSlice";
import orderReducer from "./orderSlice";

const rootReducer = combineReducers({
    cart: cartReducer,
    orders: orderReducer,
});

const persistConfig = {
    key: "root",
    storage,
    version: 1,
    migrate: async (state: any) => {
        if (!state) return rootReducer(undefined, { type: "@@INIT" });

        return {
            ...state,
            cart: {
                items: Array.isArray(state.cart?.items) ? state.cart.items : [],
                isOpen: !!state.cart?.isOpen,
            },
        };
    },
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
