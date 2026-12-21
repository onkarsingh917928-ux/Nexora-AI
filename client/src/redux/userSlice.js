import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",

  initialState: {
    userData: null
  },

  reducers: {
    setUserdata: (state, action) => {
      state.userData = action.payload;
    },

    clearUserdata: (state) => {
      state.userData = null;
    }
  }
});

export const {
  setUserdata,
  clearUserdata
} = userSlice.actions;

export default userSlice.reducer;