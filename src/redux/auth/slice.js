import { createSlice } from '@reduxjs/toolkit';
import { logIn, logOut, refreshUser, register, updateAvatar, updateProfile, updateTheme } from './operations.js';

const initialState = {
  user: null,
  token: null,
  isLoggedIn: false,
  // true on start: the app first checks the saved token, so a deep link is not redirected
  isRefreshing: true,
};

const setSession = (state, { payload }) => {
  state.user = payload.user;
  state.token = payload.token;
  state.isLoggedIn = true;
};

const clearSession = () => ({ ...initialState, isRefreshing: false });

const authSlice = createSlice({
  name: 'auth',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(register.fulfilled, setSession)
      .addCase(logIn.fulfilled, setSession)
      .addCase(logOut.fulfilled, clearSession)
      .addCase(logOut.rejected, clearSession)
      .addCase(refreshUser.pending, (state) => {
        state.isRefreshing = true;
      })
      .addCase(refreshUser.fulfilled, (state, { payload }) => {
        state.user = payload;
        state.isLoggedIn = true;
        state.isRefreshing = false;
      })
      .addCase(refreshUser.rejected, (state, { payload }) => {
        state.isRefreshing = false;
        // a wrong or expired token is removed
        if (payload !== 'No token') {
          state.token = null;
          state.user = null;
          state.isLoggedIn = false;
        }
      })
      .addCase(updateProfile.fulfilled, (state, { payload }) => {
        state.user = payload;
      })
      .addCase(updateTheme.fulfilled, (state, { payload }) => {
        state.user = payload;
      })
      .addCase(updateAvatar.fulfilled, (state, { payload }) => {
        state.user.avatarURL = payload;
      });
  },
});

export const authReducer = authSlice.reducer;
