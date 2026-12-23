import { createSlice } from '@reduxjs/toolkit';
import { logOut } from '../auth/operations.js';
import { addBoard, deleteBoard, editBoard, fetchBoards } from './operations.js';

const boardsSlice = createSlice({
  name: 'boards',
  initialState: { items: [] },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBoards.fulfilled, (state, { payload }) => {
        state.items = payload;
      })
      .addCase(addBoard.fulfilled, (state, { payload }) => {
        state.items.push(payload);
      })
      .addCase(editBoard.fulfilled, (state, { payload }) => {
        const index = state.items.findIndex((board) => board._id === payload._id);
        if (index !== -1) state.items[index] = payload;
      })
      .addCase(deleteBoard.fulfilled, (state, { payload }) => {
        state.items = state.items.filter((board) => board._id !== payload);
      })
      .addCase(logOut.fulfilled, (state) => {
        state.items = [];
      });
  },
});

export const boardsReducer = boardsSlice.reducer;
export const selectBoards = (state) => state.boards.items;
