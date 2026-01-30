import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
import type { Diamond } from "../../utils/types";

interface DiamondsState {
  list: Diamond[];
  selected: Diamond | null;
  loading: boolean;
  error: string | null;
}

const initialState: DiamondsState = {
  list: [],
  selected: null,
  loading: false,
  error: null,
};

export const fetchDiamonds = createAsyncThunk(
  "diamonds/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get<Diamond[]>("/admin/diamonds");
      return data;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message ?? "Failed to fetch diamonds");
    }
  }
);

export const createDiamond = createAsyncThunk(
  "diamonds/create",
  async (
    payload: { name: string; description?: string; basePrice: number; imageUrl?: string },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await api.post<Diamond>("/admin/diamonds", {
        name: payload.name,
        base_price: payload.basePrice,
      });
      return data;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message ?? "Failed to create diamond");
    }
  }
);

const diamondsSlice = createSlice({
  name: "diamonds",
  initialState,
  reducers: {
    clearSelected: (state) => {
      state.selected = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDiamonds.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDiamonds.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.list = payload;
      })
      .addCase(fetchDiamonds.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload as string;
      })
      .addCase(createDiamond.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createDiamond.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.list.push(payload);
      })
      .addCase(createDiamond.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload as string;
      });
  },
});

export const { clearSelected, clearError } = diamondsSlice.actions;
export default diamondsSlice.reducer;
