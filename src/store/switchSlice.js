import { createSlice } from "@reduxjs/toolkit";

const switchSlice = createSlice({
  name: "interrupteur",
  initialState: { isOn: false },
  reducers: {
    toggle: (state) => {
      state.isOn = !state.isOn;
    },
  },
});

export const { toggle } = switchSlice.actions;
export default switchSlice.reducer;