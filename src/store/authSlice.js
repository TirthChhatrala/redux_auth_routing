import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authService from '../services/authService';
import { loadAuthFromStorage, saveAuthToStorage, clearAuthFromStorage } from '../utils/localStorage';

const persisted = loadAuthFromStorage();

const initialState = {
  user: persisted?.user || null,
  token: persisted?.token || null,
  loading: false,
  error: null
};

export const login = createAsyncThunk('auth/login', async (data, thunkAPI) => {
  try {
    const res = await authService.login(data);
    saveAuthToStorage(res);
    return res;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const register = createAsyncThunk('auth/register', async (data, thunkAPI) => {
  try {
    const res = await authService.register(data);
    saveAuthToStorage(res);
    return res;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const logout = createAsyncThunk('auth/logout', async () => {
  authService.logout();
  clearAuthFromStorage();
  return {};
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    }
  },
  extraReducers: (b) => {
    b.addCase(login.pending, (s) => { s.loading = true; s.error = null })
     .addCase(login.fulfilled, (s, a) => { s.loading = false; s.user = a.payload.user; s.token = a.payload.token })
     .addCase(login.rejected, (s, a) => { s.loading = false; s.error = a.payload })

     .addCase(register.pending, (s) => { s.loading = true; s.error = null })
     .addCase(register.fulfilled, (s, a) => { s.loading = false; s.user = a.payload.user; s.token = a.payload.token })
     .addCase(register.rejected, (s, a) => { s.loading = false; s.error = a.payload })

     .addCase(logout.fulfilled, (s) => { s.user = null; s.token = null });
  }
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
