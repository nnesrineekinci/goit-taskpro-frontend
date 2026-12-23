import { createAsyncThunk } from '@reduxjs/toolkit';
import { api, clearAuthHeader, getErrorMessage, setAuthHeader } from '../../services/api.js';

export const register = createAsyncThunk('auth/register', async (credentials, thunkAPI) => {
  try {
    const { data } = await api.post('/auth/register', credentials);
    setAuthHeader(data.token);
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(getErrorMessage(error));
  }
});

export const logIn = createAsyncThunk('auth/login', async (credentials, thunkAPI) => {
  try {
    const { data } = await api.post('/auth/login', credentials);
    setAuthHeader(data.token);
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(getErrorMessage(error));
  }
});

// the client is logged out whatever the server answers
export const logOut = createAsyncThunk('auth/logout', async () => {
  try {
    await api.post('/auth/logout');
  } catch {
    // ignore: the token is removed on the client anyway
  }
  clearAuthHeader();
});

export const refreshUser = createAsyncThunk('auth/refresh', async (_, thunkAPI) => {
  const token = thunkAPI.getState().auth.token;
  if (!token) return thunkAPI.rejectWithValue('No token');
  try {
    setAuthHeader(token);
    const { data } = await api.get('/users/current');
    return data.user;
  } catch (error) {
    clearAuthHeader();
    return thunkAPI.rejectWithValue(getErrorMessage(error));
  }
});

export const updateProfile = createAsyncThunk('auth/updateProfile', async (values, thunkAPI) => {
  try {
    const { data } = await api.patch('/users/profile', values);
    return data.user;
  } catch (error) {
    return thunkAPI.rejectWithValue(getErrorMessage(error));
  }
});

export const updateTheme = createAsyncThunk('auth/updateTheme', async (theme, thunkAPI) => {
  try {
    const { data } = await api.patch('/users/theme', { theme });
    return data.user;
  } catch (error) {
    return thunkAPI.rejectWithValue(getErrorMessage(error));
  }
});

export const updateAvatar = createAsyncThunk('auth/updateAvatar', async (file, thunkAPI) => {
  try {
    const formData = new FormData();
    formData.append('avatar', file);
    const { data } = await api.patch('/users/avatar', formData);
    return data.avatarURL;
  } catch (error) {
    return thunkAPI.rejectWithValue(getErrorMessage(error));
  }
});

export const sendHelp = createAsyncThunk('auth/sendHelp', async (values, thunkAPI) => {
  try {
    await api.post('/users/help', values);
  } catch (error) {
    return thunkAPI.rejectWithValue(getErrorMessage(error));
  }
});
