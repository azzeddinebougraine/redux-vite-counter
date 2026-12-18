import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import switchReducer from "./switchSlice";
import optionsReducer from "./optionsSlice";
import expenseReducer from "./expenseSlice";

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        interrupteur: switchReducer,
        options: optionsReducer,
        expense: expenseReducer,
    },
});