import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
import type { User } from "../../utils/types";

interface UsersState {
  list: User[];
  loading: boolean;
  createLoading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  list: [],
  loading: false,
  createLoading: false,
  error: null,
};

export const fetchUsers = createAsyncThunk(
  "users/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get<User[]>("/admin/users");
      return data;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? "Failed to fetch users"
      );
    }
  }
);

export const createUser = createAsyncThunk(
  "users/create",
  async (
    payload: { name: string; email: string; password: string; role?: "ADMIN" | "USER" },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await api.post<User>("/admin/users", payload);
      return data;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? "Failed to create user"
      );
    }
  }
);

export const updateUserStatus = createAsyncThunk(
  "users/updateStatus",
  async (
    { userId, is_active }: { userId: string; is_active: boolean },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await api.patch<{ id: string; is_active: boolean }>(
        `/admin/users/${userId}`,
        { is_active }
      );
      return data;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? "Failed to update user status"
      );
    }
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    clearUsersError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.list = payload;
      })
      .addCase(fetchUsers.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload as string;
      })
      .addCase(createUser.pending, (state) => {
        state.createLoading = true;
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, { payload }) => {
        state.createLoading = false;
        state.list.push(payload);
      })
      .addCase(createUser.rejected, (state, { payload }) => {
        state.createLoading = false;
        state.error = payload as string;
      })
      .addCase(updateUserStatus.fulfilled, (state, { payload }) => {
        const idx = state.list.findIndex((u) => u.id === payload.id);
        if (idx >= 0) {
          (state.list[idx] as any).is_active = payload.is_active;
        }
      });
  },
});

export const { clearUsersError } = usersSlice.actions;
export default usersSlice.reducer;
