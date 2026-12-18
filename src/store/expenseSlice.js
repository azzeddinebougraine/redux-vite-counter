import { createSlice, nanoid } from "@reduxjs/toolkit";

const expenseSlice = createSlice({
  name: "expense",
  initialState: { income: 2000, items: [] },
  reducers: {
    setIncome: (state, action) => {
      state.income = action.payload;
    },
    addExpense: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare: (title, amount) => ({
        payload: { id: nanoid(), title, amount: Number(amount) },
      }),
    },
    removeExpense: (state, action) => {
      state.items = state.items.filter((e) => e.id !== action.payload);
    },
  },
});

export const { setIncome, addExpense, removeExpense } = expenseSlice.actions;
export default expenseSlice.reducer;