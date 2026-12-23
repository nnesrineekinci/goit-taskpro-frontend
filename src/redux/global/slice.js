import { createSlice } from '@reduxjs/toolkit';

const isPending = (action) => action.type.endsWith('/pending');
const isSettled = (action) => action.type.endsWith('/fulfilled') || action.type.endsWith('/rejected');

// global.isLoading is true while at least one async request is running
const globalSlice = createSlice({
  name: 'global',
  initialState: { isLoading: false, pendingRequests: 0 },
  extraReducers: (builder) => {
    builder
      .addMatcher(isPending, (state) => {
        state.pendingRequests += 1;
        state.isLoading = true;
      })
      .addMatcher(isSettled, (state) => {
        state.pendingRequests = Math.max(0, state.pendingRequests - 1);
        state.isLoading = state.pendingRequests > 0;
      });
  },
});

export const globalReducer = globalSlice.reducer;
export const selectIsLoading = (state) => state.global.isLoading;
