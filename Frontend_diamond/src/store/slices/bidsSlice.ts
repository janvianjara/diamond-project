import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
import type { Bid, UserBid } from "../../utils/types";

interface BidsState {
  list: Bid[];          // all admin bids
  currentBid: Bid | null;
  userBids: UserBid[];
  selected: Bid | null;
  loading: boolean;
  createLoading: boolean;
  error: string | null;
}

const initialState: BidsState = {
  list: [],
  currentBid: null,
  userBids: [],
  selected: null,
  loading: false,
  createLoading: false,
  error: null,
};

/* =========================
   ADMIN – FETCH ALL BIDS
   GET /admin/bids
========================= */
export const fetchAdminBids = createAsyncThunk(
  "bids/fetchAdminBids",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get<Bid[]>("/admin/bids");
      return data;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? "Failed to fetch bids"
      );
    }
  }
);

/* =========================
   ADMIN – FETCH BID BY ID
   GET /admin/bids/:id
========================= */
export const fetchBidById = createAsyncThunk(
  "bids/fetchById",
  async (bidId: string, { rejectWithValue }) => {
    try {
      const { data } = await api.get<Bid>(`/admin/bids/${bidId}`);
      return data;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? "Failed to fetch bid"
      );
    }
  }
);

/* =========================
   ADMIN – CREATE BID
   POST /admin/bids
   Payload matches Sequelize Bid model: diamond_id, base_bid_price, start_time, end_time (status DRAFT, created_by from backend)
========================= */
export const createBid = createAsyncThunk(
  "bids/create",
  async (
    payload: {
      diamond_id: string;
      base_bid_price: number;
      start_time: string;
      end_time: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await api.post<Bid>("/admin/bids", payload);
      return data;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? "Failed to create bid"
      );
    }
  }
);

/* =========================
   ADMIN – FETCH USER BIDS
   GET /admin/bids/:id/user-bids
   Returns { bids, highestBid }
========================= */
export const fetchUserBidsForBid = createAsyncThunk(
  "bids/fetchUserBids",
  async (bidId: string, { rejectWithValue }) => {
    try {
      const { data } = await api.get<{ bids: UserBid[]; highestBid: string | null }>(
        `/admin/bids/${bidId}/user-bids`
      );
      const bids = Array.isArray(data) ? data : (data?.bids ?? []);
      return bids;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? "Failed to fetch user bids"
      );
    }
  }
);

/* =========================
   ADMIN – ACTIVATE BID
   PATCH /admin/bids/:id/activate
========================= */
export const activateBid = createAsyncThunk(
  "bids/activate",
  async (bidId: string, { rejectWithValue }) => {
    try {
      const { data } = await api.patch<Bid>(
        `/admin/bids/${bidId}/activate`
      );
      return data;
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? "Failed to activate bid"
      );
    }
  }
);

/* =========================
   ADMIN – DECLARE RESULT
   POST /admin/bids/:id/declare-result
========================= */
export const declareResult = createAsyncThunk(
  "bids/declareResult",
  async (bidId: string, { rejectWithValue }) => {
    try {
      const { data } = await api.post<{ winnerId?: string }>(
        `/admin/bids/${bidId}/declare-result`
      );
      return { bidId, winnerId: data.winnerId };
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        err.response?.data?.message ?? "Failed to declare result"
      );
    }
  }
);

const bidsSlice = createSlice({
  name: "bids",
  initialState,
  reducers: {
    setSelectedBid: (state, { payload }: { payload: Bid | null }) => {
      state.selected = payload;
    },
    clearCurrentBid: (state) => {
      state.currentBid = null;
    },
    clearBidsError: (state) => {
      state.error = null;
    },
    clearUserBids: (state) => {
      state.userBids = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminBids.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminBids.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.list = payload;
      })
      .addCase(fetchAdminBids.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload as string;
      })
      .addCase(fetchBidById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBidById.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.currentBid = payload;
      })
      .addCase(fetchBidById.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload as string;
      })
      .addCase(createBid.pending, (state) => {
        state.createLoading = true;
      })
      .addCase(createBid.fulfilled, (state, { payload }) => {
        state.createLoading = false;
        state.list.push(payload);
      })
      .addCase(fetchUserBidsForBid.pending, (state) => {
        state.error = null;
      })
      .addCase(fetchUserBidsForBid.fulfilled, (state, { payload }) => {
        state.userBids = Array.isArray(payload) ? payload : [];
      })
      .addCase(fetchUserBidsForBid.rejected, (state, { payload }) => {
        state.error = payload as string;
      })
      .addCase(activateBid.fulfilled, (state, { payload }) => {
        const idx = state.list.findIndex((b) => b.id === payload.id);
        if (idx !== -1) state.list[idx] = payload;
        if (state.currentBid?.id === payload.id) {
          state.currentBid = payload;
        }
      })
      .addCase(declareResult.fulfilled, (state, { payload }) => {
        const idx = state.list.findIndex((b) => b.id === payload.bidId);
        if (idx !== -1) {
          state.list[idx] = {
            ...state.list[idx],
            status: "CLOSED",
            resultDeclared: true,
            winnerId: payload.winnerId,
          };
        }
        if (state.currentBid?.id === payload.bidId) {
          state.currentBid = {
            ...state.currentBid,
            status: "CLOSED",
            resultDeclared: true,
            winnerId: payload.winnerId,
          };
        }
      });
  },
});

export const {
  setSelectedBid,
  clearCurrentBid,
  clearBidsError,
  clearUserBids,
} = bidsSlice.actions;

export default bidsSlice.reducer;
