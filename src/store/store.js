import { configureStore } from "@reduxjs/toolkit";
import { RootReducers } from "./root/RootReducers";

export const store = configureStore({
    reducer: RootReducers
})