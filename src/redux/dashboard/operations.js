import { createAsyncThunk } from '@reduxjs/toolkit';
import { api, getErrorMessage } from '../../services/api.js';

const request = (name, fn) =>
  createAsyncThunk(name, async (arg, thunkAPI) => {
    try {
      return await fn(arg);
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error));
    }
  });

export const fetchBoard = request('dashboard/fetch', async (id) => {
  const { data } = await api.get(`/boards/${id}`);
  return data;
});

export const addColumn = request('columns/add', async ({ boardId, title }) => {
  const { data } = await api.post(`/boards/${boardId}/columns`, { title });
  return data.column;
});

export const editColumn = request('columns/edit', async ({ id, title }) => {
  const { data } = await api.patch(`/columns/${id}`, { title });
  return data.column;
});

export const deleteColumn = request('columns/delete', async (id) => {
  await api.delete(`/columns/${id}`);
  return id;
});

export const addCard = request('cards/add', async ({ columnId, values }) => {
  const { data } = await api.post(`/columns/${columnId}/cards`, values);
  return data.card;
});

export const editCard = request('cards/edit', async ({ id, values }) => {
  const { data } = await api.patch(`/cards/${id}`, values);
  return data.card;
});

export const deleteCard = request('cards/delete', async (id) => {
  await api.delete(`/cards/${id}`);
  return id;
});

export const moveCard = request('cards/move', async ({ id, columnId }) => {
  const { data } = await api.patch(`/cards/${id}/move`, { columnId });
  return data.card;
});
