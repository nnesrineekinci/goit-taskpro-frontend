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

export const fetchBoards = request('boards/fetchAll', async () => {
  const { data } = await api.get('/boards');
  return data.boards;
});

export const addBoard = request('boards/add', async (values) => {
  const { data } = await api.post('/boards', values);
  return data.board;
});

export const editBoard = request('boards/edit', async ({ id, values }) => {
  const { data } = await api.patch(`/boards/${id}`, values);
  return data.board;
});

export const deleteBoard = request('boards/delete', async (id) => {
  await api.delete(`/boards/${id}`);
  return id;
});
