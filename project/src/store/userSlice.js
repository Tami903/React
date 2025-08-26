import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: { userId: null, userName: null },
  reducers: {
    setUser: (state, action) => {
      state.userId = action.payload.userId;
      state.userName = action.payload.userName;
    },
    logout: (state) => {
      state.userId = null;
      state.userName = null;
    }
  }
});

export const { setUser, logout } = userSlice.actions;
export default userSlice.reducer;