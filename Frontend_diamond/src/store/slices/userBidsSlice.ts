import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
import type { Bid, UserBid } from "../../utils/types";

interface UserBidsState {
  /** Active bids (for user to place/edit) */
  activeBids: Bid[];
  /** Current user's bid history */
  myBids: UserBid[];
  /** Selected bid for place/edit */
  selectedBid: Bid | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserBidsState = {
  activeBids: [],
  myBids: [],
  selectedBid: null,
  loading: false,
  error: null,
};

/** GET /user/bids/active → list of ACTIVE bid sessions (for /user/bids page). */
export const fetchActiveBids = createAsyncThunk(
  "userBids/fetchActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/user/bids/active");
      const data = res.data;
      if (data == null) return [];
      if (Array.isArray(data)) return data;
      if (data && typeof data === "object" && Array.isArray(data.bids)) return data.bids;
      return [];
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string }; status?: number } };
      const msg = err.response?.data?.message ?? "Failed to fetch active bids";
      if (err.response?.status === 403) {
        return rejectWithValue("Access denied. Please log in as a user (not admin).");
      }
      return rejectWithValue(msg);
    }
  }
);

export const fetchMyBids = createAsyncThunk(
  "userBids/fetchMyBids",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get<any[]>("/user/bids");
      const normalized = (Array.isArray(data) ? data : []).map((b: any) => ({
        ...b,
        bidId: b.bid_id ?? b.bidId,
        amount: Number(b.current_amount ?? b.amount ?? 0),
      }));
      return normalized;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message ?? "Failed to fetch your bids");
    }
  }
);

export const placeBid = createAsyncThunk(
  "userBids/place",
  async (
    { bidId, amount }: { bidId: string; amount: number },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await api.post<UserBid>("/user/bids", { bidId, amount });
      return data;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message ?? "Failed to place bid");
    }
  }
);

export const editBid = createAsyncThunk(
  "userBids/edit",
  async (
    { bidId, amount }: { bidId: string; amount: number },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await api.post<UserBid>("/user/bids", { bidId, amount });
      return data;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message ?? "Failed to edit bid");
    }
  }
);

const userBidsSlice = createSlice({
  name: "userBids",
  initialState,
  reducers: {
    setSelectedBid: (state, { payload }: { payload: Bid | null }) => {
      state.selectedBid = payload;
    },
    clearUserBidsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchActiveBids.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActiveBids.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.activeBids = payload;
      })
      .addCase(fetchActiveBids.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload as string;
      })
      .addCase(fetchMyBids.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyBids.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.myBids = payload;
      })
      .addCase(fetchMyBids.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload as string;
      })
      .addCase(placeBid.pending, (state) => {
        state.error = null;
      })
      .addCase(placeBid.fulfilled, (state, { payload }) => {
        const normalized = {
          ...payload,
          bidId: (payload as any).bid_id ?? (payload as any).bidId,
          amount: Number((payload as any).current_amount ?? (payload as any).amount ?? 0),
        };
        const idx = state.myBids.findIndex((b) => (b.bidId ?? (b as any).bid_id) === normalized.bidId);
        if (idx >= 0) state.myBids[idx] = normalized;
        else state.myBids.push(normalized);
      })
      .addCase(placeBid.rejected, (state, { payload }) => {
        state.error = payload as string;
      })
      .addCase(editBid.pending, (state) => {
        state.error = null;
      })
      .addCase(editBid.fulfilled, (state, { payload }) => {
        const normalized = {
          ...payload,
          bidId: (payload as any).bid_id ?? (payload as any).bidId,
          amount: Number((payload as any).current_amount ?? (payload as any).amount ?? 0),
        };
        const idx = state.myBids.findIndex(
          (b) => (b.bidId ?? (b as any).bid_id) === normalized.bidId || b.id === payload.id
        );
        if (idx !== -1) state.myBids[idx] = normalized;
      })
      .addCase(editBid.rejected, (state, { payload }) => {
        state.error = payload as string;
      });
  },
});

export const { setSelectedBid, clearUserBidsError } = userBidsSlice.actions;
export default userBidsSlice.reducer;
