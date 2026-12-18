import { createSlice } from "@reduxjs/toolkit";

const optionsSlice = createSlice({
  name: "options",
  initialState: { wifi: false, bluetooth: false, gps: false },
  reducers: {
    toggleOption: (state, action) => {
      state[action.payload] = !state[action.payload];
    },
  },
});

export const { toggleOption } = optionsSlice.actions;
export default optionsSlice.reducer;