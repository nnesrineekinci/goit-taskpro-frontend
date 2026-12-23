import { createSlice } from '@reduxjs/toolkit';
import { logOut } from '../auth/operations.js';
import { deleteBoard, editBoard } from '../boards/operations.js';
import {
  addCard,
  addColumn,
  deleteCard,
  deleteColumn,
  editCard,
  editColumn,
  fetchBoard,
  moveCard,
} from './operations.js';

const initialState = { board: null, columns: [] };

const removeCard = (columns, id) => {
  for (const column of columns) {
    column.cards = column.cards.filter((card) => card._id !== id);
  }
};

// the board that is open now, with its columns and their cards
const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    resetDashboard: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBoard.pending, (state, action) => {
        // do not show the previous board while another one is loading
        if (state.board?._id !== action.meta.arg) return initialState;
      })
      .addCase(fetchBoard.fulfilled, (state, { payload }) => {
        state.board = payload.board;
        state.columns = payload.columns;
      })
      .addCase(editBoard.fulfilled, (state, { payload }) => {
        if (state.board?._id === payload._id) state.board = payload;
      })
      .addCase(deleteBoard.fulfilled, (state, { payload }) => {
        if (state.board?._id === payload) return initialState;
      })
      .addCase(addColumn.fulfilled, (state, { payload }) => {
        state.columns.push(payload);
      })
      .addCase(editColumn.fulfilled, (state, { payload }) => {
        const column = state.columns.find((c) => c._id === payload._id);
        if (column) column.title = payload.title;
      })
      .addCase(deleteColumn.fulfilled, (state, { payload }) => {
        state.columns = state.columns.filter((column) => column._id !== payload);
      })
      .addCase(addCard.fulfilled, (state, { payload }) => {
        const column = state.columns.find((c) => c._id === payload.column);
        if (column) column.cards.push(payload);
      })
      .addCase(editCard.fulfilled, (state, { payload }) => {
        for (const column of state.columns) {
          const index = column.cards.findIndex((card) => card._id === payload._id);
          if (index !== -1) column.cards[index] = payload;
        }
      })
      .addCase(deleteCard.fulfilled, (state, { payload }) => {
        removeCard(state.columns, payload);
      })
      .addCase(moveCard.fulfilled, (state, { payload }) => {
        removeCard(state.columns, payload._id);
        const column = state.columns.find((c) => c._id === payload.column);
        if (column) column.cards.push(payload);
      })
      .addCase(logOut.fulfilled, () => initialState);
  },
});

export const { resetDashboard } = dashboardSlice.actions;
export const dashboardReducer = dashboardSlice.reducer;
export const selectBoard = (state) => state.dashboard.board;
export const selectColumns = (state) => state.dashboard.columns;
