import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
import type { BidResult } from "../../utils/types";

interface ResultsState {
  list: BidResult[];
  loading: boolean;
  error: string | null;
}

const initialState: ResultsState = {
  list: [],
  loading: false,
  error: null,
};

export const fetchMyResults = createAsyncThunk(
  "results/fetchMyResults",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get<BidResult[]>("/user/results");
      return data;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message ?? "Failed to fetch results");
    }
  }
);

const resultsSlice = createSlice({
  name: "results",
  initialState,
  reducers: {
    clearResultsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyResults.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyResults.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.list = payload;
      })
      .addCase(fetchMyResults.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload as string;
      });
  },
});

export const { clearResultsError } = resultsSlice.actions;
export default resultsSlice.reducer;
