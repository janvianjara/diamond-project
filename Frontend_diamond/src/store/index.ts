import { configureStore } from "@reduxjs/toolkit";
import diamondsReducer from "./slices/diamondsSlice";
import bidsReducer from "./slices/bidsSlice";
import userBidsReducer from "./slices/userBidsSlice";
import resultsReducer from "./slices/resultsSlice";
import usersReducer from "./slices/usersSlice";

export const store = configureStore({
  reducer: {
    diamonds: diamondsReducer,
    bids: bidsReducer,
    userBids: userBidsReducer,
    results: resultsReducer,
    users: usersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
