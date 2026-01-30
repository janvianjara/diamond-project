import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  fetchActiveBids,
  fetchMyBids,
  placeBid,
  editBid,
  setSelectedBid,
  clearUserBidsError,
} from "../store/slices/userBidsSlice";

export function useUserBids() {
  const dispatch = useAppDispatch();
  const { activeBids, myBids, selectedBid, loading, error } = useAppSelector((s) => s.userBids);

  const loadActive = useCallback(() => dispatch(fetchActiveBids()), [dispatch]);
  const loadMyBids = useCallback(() => dispatch(fetchMyBids()), [dispatch]);

  return {
    activeBids,
    myBids,
    selectedBid,
    loading,
    error,
    fetchActiveBids: loadActive,
    fetchMyBids: loadMyBids,
    placeBid: (bidId: string, amount: number) => dispatch(placeBid({ bidId, amount })),
    editBid: (bidId: string, amount: number) => dispatch(editBid({ bidId, amount })),
    setSelectedBid: (bid: typeof selectedBid) => dispatch(setSelectedBid(bid)),
    clearError: () => dispatch(clearUserBidsError()),
  };
}
